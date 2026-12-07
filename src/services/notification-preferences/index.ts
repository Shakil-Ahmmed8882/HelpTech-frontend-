"use server";

import { cookies } from "next/headers";
import axiosInstance from "@/src/lib/AxiosInstance";
import { accessCookieOptions } from "@/src/config/cookieOptions";
import type { INotificationPreferences } from "@/src/types";

export const updateNotificationPreferences = async (
  userId: string,
  notificationPreferences: INotificationPreferences,
) => {
  try {
    const { data } = await axiosInstance.patch(`/users/${userId}`, { notificationPreferences });
    if (data?.success && data?.data?.accessToken) {
      cookies().set("accessToken", data.data.accessToken, accessCookieOptions);
    }
    return data;
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message || "Could not save notification preferences";
    throw new Error(message);
  }
};
