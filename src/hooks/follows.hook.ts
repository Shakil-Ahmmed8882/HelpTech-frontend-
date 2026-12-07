import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { addFollow, getAllFollowersOfSingleUser, getAllFollowingsOfSingleUser, isFollowing, unfollow } from "../services/follows";

export const useAddFollows = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["ADD_FOLLOWS"],
    mutationFn: async (followData: any) => await addFollow(followData),
    onSuccess: async () => {
      toast.success("Followed");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["FOLLOWERS"] }),
        queryClient.invalidateQueries({ queryKey: ["FOLLOWINGS"] }),
        queryClient.invalidateQueries({ queryKey: ["FOLLOWINGS_SEARCH"] }),
      ]);
    },
    onError: (error: Error) => toast.error(error.message || "Could not follow user"),
  });
};


  export const useIsFollowing = () => {

    return useMutation({
        mutationKey: ["IS_FOLLOWING"],
        mutationFn: async(isFollowingData:any) => await isFollowing(isFollowingData),
        // onSuccess: () => toast.success("unfollowed")
    })

}

  export const useUnfollow = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["UNFOLLOW"],
        mutationFn: async(id:string) => await unfollow(id),
        onSuccess: async () => {
          toast.success("Unfollowed");
          await Promise.all([
            queryClient.invalidateQueries({ queryKey: ["FOLLOWERS"] }),
            queryClient.invalidateQueries({ queryKey: ["FOLLOWINGS"] }),
            queryClient.invalidateQueries({ queryKey: ["FOLLOWINGS_SEARCH"] }),
          ]);
        },
        onError: (error: Error) => toast.error(error.message || "Could not unfollow user"),
    })

}

export const useGetAllFollowersOfSingleUser = (id: string | undefined) => {
  return useQuery({
    queryKey: ["FOLLOWERS", id],
    queryFn: async () => {
      if (!id) return null;
      return await getAllFollowersOfSingleUser(id);
    },
    enabled: Boolean(id),
  });
};

export const useGetAllFollowingsOfSingleUser = (id: string | undefined) => {
  return useQuery({
    queryKey: ["FOLLOWINGS", id],
    queryFn: async () => {
      if (!id) return null;
      return await getAllFollowingsOfSingleUser(id);
    },
    enabled: Boolean(id),
  });
};

export const useSearchFollowings = (id: string | undefined, searchTerm: string) => {
  return useQuery({
    queryKey: ["FOLLOWINGS_SEARCH", id, searchTerm],
    queryFn: async () => {
      if (!id || !searchTerm) return null;
      return await getAllFollowingsOfSingleUser(id, searchTerm);
    },
    enabled: Boolean(id && searchTerm),
  });
};
