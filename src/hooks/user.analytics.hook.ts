import { useQuery } from "@tanstack/react-query";
import { getUserActions } from "../services/user-analytics";

export const useGetUserActionCounts = (enabled = true) => {
    return useQuery({
      queryKey: ["USER_ACTION_COUNTS"],
      queryFn: async () => await getUserActions(),
      enabled,
    });
};
