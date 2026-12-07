import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getDBStoredUser } from "@/src/services/authService";
import { updateNotificationPreferences } from "@/src/services/notification-preferences";
import type { INotificationPreferences } from "@/src/types";

export const useGetNotificationPreferences = (userId: string | undefined) =>
  useQuery({
    queryKey: ["USER_NOTIFICATION_PREFERENCES", userId],
    queryFn: async () => {
      if (!userId) throw new Error("User is not available");
      const response = await getDBStoredUser(userId);
      if (!response?.data) throw new Error(response?.message || "Could not load notification preferences");
      return response.data;
    },
    enabled: Boolean(userId),
  });

export const useUpdateNotificationPreferences = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["USER_NOTIFICATION_PREFERENCES"],
    mutationFn: ({ userId, preferences }: { userId: string; preferences: INotificationPreferences }) =>
      updateNotificationPreferences(userId, preferences),
    onSuccess: async (_response, variables) => {
      queryClient.setQueryData(["USER_NOTIFICATION_PREFERENCES", variables.userId], (current: any) =>
        current ? { ...current, notificationPreferences: variables.preferences } : current,
      );
      toast.success("Preferences saved");
    },
    onError: (error: Error) => toast.error(error.message || "Could not save notification preferences"),
  });
};
