"use server";


import axiosInstance from "@/src/lib/AxiosInstance";
import { cookies } from "next/headers";

export const pay = async (amount:number) => {
    const token  = cookies().get("accessToken")?.value


    try {
      const { data } = await axiosInstance.post("/payments/pay", 
        { amount }, 
        {
          headers: {
            Authorization: `${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return data
    } catch (error: any) {
    throw new Error(error);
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


