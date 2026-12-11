"use server";


import axiosInstance from "@/src/lib/AxiosInstance";
import { cookies } from "next/headers";
import axios from "axios";
import { getCurrentUser, getNewAccessToken } from "../authService";
import { accessCookieOptions } from "@/src/config/cookieOptions";
import type { IUser } from "@/src/types";
import { redirect } from "next/navigation";

export type PaymentCheckout = { url: string; tranId: string };
export type PaymentResult =
  | ({ success: true } & PaymentCheckout)
  | { success: false; message: string };

export const pay = async (amount: number): Promise<PaymentResult> => {
  if (!cookies().get("accessToken")?.value) {
    return { success: false, message: "Please sign in before starting a payment." };
  }

  try {
    const { data } = await axiosInstance.post("/payments/pay", { amount }, {
      timeout: 45_000,
      signal: AbortSignal.timeout(45_000),
    });
    if (typeof data?.url !== "string" || !data.url) {
      return { success: false, message: "The payment provider did not return a checkout link. Please try again later." };
    }
    return { success: true, url: data.url, tranId: data.tranId };
  } catch (error) {
    // Expected failures are data: Next.js hides thrown server errors in production.
    const backendMessage = axios.isAxiosError(error) && error.response?.data?.message;
    return {
      success: false,
      message: typeof backendMessage === "string"
        ? backendMessage
        : "The payment service did not respond. Please try again later.",
    };
  }
};

export type PaymentConfirmation = {
  status: "PAID" | "PENDING" | "FAILED" | "UNKNOWN";
  message: string;
  user?: IUser;
  needsSignIn?: boolean;
};

export const signInForPayment = async (transactionId: string): Promise<void> => {
  cookies().delete("accessToken");
  cookies().delete("refreshToken");
  const returnPath = `/pricing/payment-success/${encodeURIComponent(transactionId)}`;
  redirect(`/login?${new URLSearchParams({ redirect: returnPath })}`);
};

export const confirmPayment = async (transactionId: string): Promise<PaymentConfirmation> => {
  const signIn = { status: "UNKNOWN" as const, message: "Sign in to the account that made this payment to check its status.", needsSignIn: true };
  if (!transactionId) return { status: "UNKNOWN", message: "The transaction ID is missing." };
  try {
    if (!cookies().get("accessToken")?.value && cookies().get("refreshToken")?.value) {
      const refreshed = await getNewAccessToken();
      if (refreshed?.accessToken) cookies().set("accessToken", refreshed.accessToken, accessCookieOptions);
    }
    if (!cookies().get("accessToken")?.value) return signIn;
    const { data } = await axiosInstance.get(`/payments/status/${encodeURIComponent(transactionId)}`, {
      timeout: 8_000,
      signal: AbortSignal.timeout(8_000),
    });
    const status = data?.data?.status;
    if (status === "PAID") {
      try {
        const refreshed = await getNewAccessToken();
        if (!refreshed?.accessToken) throw new Error("Account refresh failed");
        cookies().set("accessToken", refreshed.accessToken, accessCookieOptions);
        const user = await getCurrentUser();
        return { status: "PAID", message: "Your payment is verified and Premium access is active.", user: user ?? undefined };
      } catch {
        return { status: "PAID", message: "Your payment is verified. Sign in again to refresh Premium access on this device.", needsSignIn: true };
      }
    }
    if (status === "FAILED") return { status, message: "The payment was cancelled or did not complete. You can retry from the Premium plan page." };
    return { status: "PENDING", message: "We haven't confirmed this payment yet. Check again shortly. If money was deducted, contact support before paying again." };
  } catch (error) {
    if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) return signIn;
    return { status: "UNKNOWN", message: "We couldn't verify this payment for your account. Check again or contact support with the transaction ID." };
  }
};



export interface PaymentHistoryQuery {
  searchTerm: string;
  page: number;
  limit: number;
  sort: string;
}

export const getAllPaymentHistories = async (query: PaymentHistoryQuery) => {
  try {
    const { data } = await axiosInstance.get("/payments", {
      params: query,
    });
    return data;
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || "Request failed";
    throw new Error(`Failed to fetch payment histories: ${message}`);
  }
};

export const getAllPaymentHistoriesOfSingleUser = async (query: PaymentHistoryQuery) => {
  try {
    const { data } = await axiosInstance.get("/payments/single-user", {
      params: query,
    });
    return data;
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || "Request failed";
    throw new Error(`Failed to fetch payment histories: ${message}`);
  }
};


