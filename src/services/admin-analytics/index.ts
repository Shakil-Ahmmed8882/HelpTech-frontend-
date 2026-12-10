"use server";

import axiosInstance from "@/src/lib/AxiosInstance";
import { cookies } from "next/headers";

export const getAdminDashboardAnalyticMatrix = async (): Promise<{ data: any[] }> => {
  try {
    const token = cookies().get("accessToken")?.value;
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API}/analytics/matrix`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        next: {
          tags: ["ANALYTICS"],
        },
      },
    );

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.message || "Failed to fetch admin analytics");
    }

    return data;
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : "Failed to fetch admin analytics");
  }
};

export const getAllUsers = async () => {
  try {
    const { data } = await axiosInstance.get("/users");
    return data;
  } catch (error: any) {
    throw new Error("Failed to fetch users"); 
  }
};


export const deleteUser = async (id:string) => {
  try {
    const { data } = await axiosInstance.delete(`users/${id}`);
    return data;
  } catch (error: any) {
    throw new Error("Failed to delete users"); 
  }
};
