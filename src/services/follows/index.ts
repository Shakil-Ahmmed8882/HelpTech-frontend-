"use server";

import axiosInstance from "@/src/lib/AxiosInstance";
import { fetcher } from "@/src/utils/fetcher/fetcher";
import { revalidateTag } from "next/cache";

export const addFollow = async (followData: any): Promise<{ data: any[] }> => {
  revalidateTag("VOTES");
  return fetcher("follows", {
    method: "POST",
    body: JSON.stringify(followData),
  });
};

export const isFollowing = async (isFollowingData: { follower: string; following: string }) => {
  try {
    const { data } = await axiosInstance.post("/follows/is-following", isFollowingData);
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const unfollow = async (id: string): Promise<any> => {
  revalidateTag("VOTES");
  return fetcher("follows/" + id, { method: "DELETE" });
};

const getAllFollowRecords = async (path: string, searchTerm = "") => {
  const records: any[] = [];
  let page = 1;
  let totalPages = 1;
  let firstResponse: any;

  do {
    const params = new URLSearchParams({ page: String(page), limit: "100" });
    if (searchTerm) params.set("searchTerm", searchTerm);

    const response = await fetcher(path + "?" + params.toString(), {
      method: "GET",
      next: { tags: ["VOTES"] },
    });

    if (!firstResponse) firstResponse = response;
    if (Array.isArray(response?.data)) records.push(...response.data);
    totalPages = Math.max(1, Number(response?.meta?.totalPage) || 1);
    page += 1;
  } while (page <= totalPages);

  return {
    ...firstResponse,
    data: records,
    meta: {
      ...firstResponse?.meta,
      total: firstResponse?.meta?.total ?? records.length,
      limit: records.length || Number(firstResponse?.meta?.limit) || 100,
      totalPage: 1,
    },
  };
};

export const getAllFollowersOfSingleUser = async (id: string) =>
  getAllFollowRecords("follows/" + id + "/followers");

export const getAllFollowingsOfSingleUser = async (id: string, searchTerm = "") =>
  getAllFollowRecords("follows/" + id + "/followings", searchTerm);
