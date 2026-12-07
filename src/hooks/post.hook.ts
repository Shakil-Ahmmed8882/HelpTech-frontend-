import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createPost,
  deletePost,
  getAllPosts,
  getAllSearchedPosts,
  getOfMyPosts,
  getSinglePost,
  updatePost,
} from "../services/post";
import { toast } from "sonner";
import { IPost } from "../types";

export interface FeedPostParams {
  category: string;
  sort: string;
  isPremium: boolean;
  searchTerm: string;
}

export const useCreatePost = () => {
  return useMutation({
    mutationKey: ["CREATE_POST"],
    mutationFn: async (postData: any) => await createPost(postData),
    onSuccess: () => {
      toast.success("Post is created successully");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};



export const useGetAllPosts = (query: string | FeedPostParams | null) => {
  const category = typeof query === "string" ? query : query?.category;
  const searchTerm = typeof query === "object" && query ? query.searchTerm : "";

  return useQuery({
    queryKey: ["GET_ALL_POSTS", query],
    queryFn: async () => {
      if (!category) return undefined;
      const [categoryResponse, searchResponse] = await Promise.all([
        getAllPosts(category),
        searchTerm ? getAllSearchedPosts(searchTerm) : Promise.resolve(null),
      ]);

      if (!searchResponse) return categoryResponse;

      const matchingIds = new Set(
        (searchResponse.data ?? []).map((post: IPost) => post._id),
      );
      return {
        ...categoryResponse,
        data: categoryResponse.data.filter((post) => matchingIds.has(post._id)),
      };
    },
    enabled: Boolean(category),
  });
};


export const useGetAllSearchedPosts = (searchValue: string) => {
  return useQuery({
    queryKey: ["GET_ALL_SEARCHED_POSTS", searchValue],
    queryFn: async () => await getAllSearchedPosts(searchValue), 
    enabled: !!searchValue, // Only fetch when searchValue is provided
  });
};


export const useGetAllOfMyPosts = (enabled = true) => {
  return useQuery({
    queryKey: ["MY_POSTS"],
    queryFn: async () => await getOfMyPosts(),
    enabled,
  });
};

export const useUpdatePosts = () => {
  return useMutation({
    mutationKey: ["POST"],
    mutationFn: async ({ id, postData }: { id: string; postData: any }) => {
      return await updatePost(id, postData);
    },
  });
};

export const useDeletePost = () => {
  return useMutation({
    mutationKey: ["POST"],
    mutationFn: async ( id : string) => {
      return await deletePost(id);
    },
  });
};

export const useGetSinglePost = (id: string) => {
  return useQuery({
    queryKey: ["GET_SINGLE_POST", id],
    queryFn: async ({ queryKey }) => {
      const [, postId] = queryKey;
      return await getSinglePost(postId);
    },
  });
};
