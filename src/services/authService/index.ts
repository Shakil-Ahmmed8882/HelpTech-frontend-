"use server";

import { cookies } from "next/headers";
import { FieldValues } from "react-hook-form";
import { jwtDecode } from "jwt-decode";
import axiosInstance from "@/src/lib/AxiosInstance";
import axios from "axios";
import envConfig from "@/src/config/envConfig";
import {
  accessCookieOptions,
  refreshCookieOptions,
} from "@/src/config/cookieOptions";
import { createLoginLogoutHistory } from "../login-history";

// Show the backend's message ("Invalid email or password.") instead of "AxiosError: ... 401".
// For schema failures the backend sends a generic "Validation Error" plus the real reasons in
// errorSources, so show the first reason instead of the generic text.
const errorMessage = (error: any) => {
  const data = error?.response?.data;
  const firstReason = data?.errorSources?.[0]?.message;

  return firstReason || data?.message || error?.message || "Something went wrong";
};

export const registerUser = async (userData: FieldValues) => {
  try {
    const { data } = await axiosInstance.post("/auth/register", userData);
    if (data.success) {
      cookies().set("accessToken", data?.data?.accessToken, accessCookieOptions);
      cookies().set("refreshToken", data?.data?.refreshToken, refreshCookieOptions);
    }
    return data;
  } catch (error: any) {
    throw new Error(errorMessage(error));
  }
};

export const loginUser = async (userData: FieldValues) => {
  try {
    const { data } = await axiosInstance.post("/auth/login", userData);

    if (data.success) {
      cookies().set("accessToken", data?.data?.accessToken, accessCookieOptions);
      cookies().set("refreshToken", data?.data?.refreshToken, refreshCookieOptions);

      // Login history is a nice-to-have: never fail a successful login because of it.
      try {
        await createLoginLogoutHistory({ actionType: "login" });
      } catch (historyError: any) {
        console.error("[auth] login history failed:", historyError?.message);
      }
    }

    return data;
  } catch (error: any) {
    throw new Error(errorMessage(error));
  }
};

export const logout = async() => {
  await createLoginLogoutHistory({actionType: "logout"})
  cookies().delete("accessToken");
  cookies().delete("refreshToken");
};

export const getCurrentUser = async () => {
  const accessToken = cookies().get("accessToken")?.value;
  let decodedToken = null;

  if (accessToken) {
    decodedToken = await jwtDecode(accessToken);

    return {
      _id: decodedToken.userId,
      username: decodedToken.username,
      email: decodedToken.email,
      role: decodedToken.role,
      profilePhoto: decodedToken.profilePhoto,
      isPremiumUser: decodedToken.isPremiumUser,
    };
  }

  return decodedToken;
};

export const getDBStoredUser = async (id: string) => {
  const { data } = await axiosInstance.get(`/users/${id}`);
  
  
  return data;
};

export const getNewAccessToken = async () => {
  try {
    const refreshToken = cookies().get("refreshToken")?.value;

    // Plain axios on purpose: axiosInstance would re-enter its own 401 handler. The backend
    // reads the token from the body (cookie-parser never saw the old custom "cookies" header).
    const res = await axios.post(`${envConfig.baseApi}/auth/refresh-token`, {
      refreshToken,
    }, { timeout: 8_000, signal: AbortSignal.timeout(8_000) });

    return res.data?.data;
  } catch (error) {
    throw new Error("Failed to get new access token");
  }
};

export const updateUserInfo = async (id:string,userData: FieldValues) => {

  

  try {
    const { data } = await axiosInstance.put(`/users/${id}`, userData);

    // Now issue is when admin change status that user token is set in cookied
    // and admin become that user as we call the function in 2 differnt component
    // when user update profile he/she won't pass status so by checking this we ensure 
    // when admin using this function not to set cookie in browser 
    if(userData.status) return ; 
    if (data.success) {
      cookies().set("accessToken", data?.data?.accessToken, accessCookieOptions);
    }
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || error?.message || "Something went wrong",
    );
  }
};

export const resetPassword = async (userData: FieldValues) => {
  
  try {
    const { data } = await axiosInstance.post(`/auth/reset-password`, userData);
    return data;
  } catch (error: any) {
    if (error?.response) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Password update failed",
      );
    }

    throw new Error(`Network error: ${error?.message || "Unable to reach the server"}`);
  }
};
