"use server";

import axiosInstance from "@/src/lib/AxiosInstance";
import { IPost } from "@/src/types";
import { PostQueryParams, PostsResponse } from "@/src/types/post.type";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

export const createPost = async (postData: any) => {
  try {
    const { data } = await axiosInstance.post("/posts", postData);
    revalidateTag("POST");
    return data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message ?? error?.message ?? "Post could not be created");
  }
};

export const updatePost = async (id: string, postData: any) => {
  try {
    const { data } = await axiosInstance.patch(`/posts/${id}`, postData);
    revalidateTag("POST");
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

// Delete post
export const deletePost = async (id: string) => {
  try {
    const { data } = await axiosInstance.delete(`/posts/${id}`);
    revalidateTag("POST");
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

async function fetchPosts(apiUrl: string, token?: string): Promise<PostsResponse> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (token) headers.Authorization = token;

  let response: Response;
  try {
    response = await fetch(apiUrl, {
      method: "GET",
      headers,
      next: { tags: ["POST"] },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`POSTS_NETWORK_ERROR: ${message}`);
  }

  let data: PostsResponse & { message?: string };
  try {
    data = await response.json();
  } catch {
    throw new Error(`[HTTP ${response.status}] Posts response could not be read`);
  }

  if (!response.ok) {
    throw new Error(`[HTTP ${response.status}] ${data?.message ?? "Posts could not be loaded"}`);
  }

  return data;
}

// Fetch posts using the same filters as the feed and premium content views.
export const getAllPosts = async (query: string | PostQueryParams): Promise<PostsResponse> => {
  try {
    const token = cookies().get("accessToken")?.value;
    const filters = typeof query === "string" ? { category: query } : query;
    const params = new URLSearchParams();
    const category = filters.category?.trim();
    if (category && category !== "all" && category !== "null") {
      params.set("category", category);
    }
    if (filters.sort) params.set("sort", filters.sort);
    if (filters.isPremium) params.set("isPremium", "true");
    if (filters.searchTerm?.trim()) params.set("searchTerm", filters.searchTerm.trim());
    const queryString = params.toString();
    const apiUrl = `${process.env.NEXT_PUBLIC_BASE_API}/posts${queryString ? `?${queryString}` : ""}`;

    const data = await fetchPosts(apiUrl, token);
    revalidateTag("POST");
    return data;
  } catch (error) {
    throw error instanceof Error ? error : new Error(String(error));
  }
};

// =============================================================

export const getAllSearchedPosts = async (searchTerm = "") => {
  try {
    const token = cookies().get("accessToken")?.value;
    return await fetchPosts(
      `${process.env.NEXT_PUBLIC_BASE_API}/posts?searchTerm=${encodeURIComponent(searchTerm)}`,
      token
    );
  } catch (error) {
    throw error instanceof Error ? error : new Error(String(error));
  }
};

export const getOfMyPosts = async () => {
  try {
    const token = cookies().get("accessToken")?.value;
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API}/posts/my-posts`,
      {
        method: "GET",
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
        next: {
          tags: ["POST"],
        },
      }
    );
    const data = await res.json();

    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

export const getSinglePost = async (id: string): Promise<{ data: IPost }> => {
  try {
    const token = cookies().get("accessToken")?.value;
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/posts/${id}`, {
      method: "GET",
      headers: {
        Authorization: `${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
      next: {
        tags: ["POST"],
      },
    });
    const data = await res.json();
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};
