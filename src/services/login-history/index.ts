"use server";

import axiosInstance from "@/src/lib/AxiosInstance";
import { revalidateTag } from "next/cache";


export const createLoginLogoutHistory = async (actionType: {
  actionType: string;
}) => {
  try {
    const { data } = await axiosInstance.post(
      "/login/logout-histories",
      actionType
    );
    revalidateTag("LOGIN_LOGOUT_HISTORY");

    console.log(data);
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export interface LoginHistoryQuery {
  searchTerm: string;
  page: number;
  limit: number;
  sort: string;
}

export interface LoginHistoryResponse {
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPage?: number;
  };
  data?: import("@/src/types/history.type").ILoginHistory[];
}

export const getAllLoginAndOutHistories = async (query: LoginHistoryQuery) => {
  try {
    const { data } = await axiosInstance.get("/login/logout-histories", {
      params: query,
    });
    return data;
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || "Request failed";
    throw new Error(`Failed to fetch login/logout histories: ${message}`);
  }
};

export const getAllLoginAndOutHistoriesOfSingleUser = async (query: LoginHistoryQuery) => {
  try {
    const { data } = await axiosInstance.get("/login/logout-histories/single-user", {
      params: query,
    });
    return data;
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || "Request failed";
    throw new Error(`Failed to fetch login/logout histories: ${message}`);
  }
};


