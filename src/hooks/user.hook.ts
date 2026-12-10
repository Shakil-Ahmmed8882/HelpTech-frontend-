import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getDBStoredUser, updateUserInfo } from "../services/authService";
import type { IPrivacySettings } from "@/src/types";


export const useGetDBStoredUser = (id: string | undefined) => {
    return useQuery({
        queryKey: ["DB_USER", id],
        queryFn: async () => {
            if (!id) return null;
            return await getDBStoredUser(id);
        },
        enabled: Boolean(id),
    });
};

export const useUpdatePrivacySettings = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["USER_PRIVACY_SETTINGS"],
        mutationFn: async ({ userId, privacy }: { userId: string; privacy: IPrivacySettings }) => {
            const response = await updateUserInfo(userId, { privacy });
            if (!response?.success) {
                throw new Error(response?.message || "Could not save privacy settings.");
            }
            return response;
        },
        onSuccess: (_response, variables) => {
            queryClient.setQueryData(["DB_USER", variables.userId], (current: any) =>
                current?.data
                    ? { ...current, data: { ...current.data, privacy: variables.privacy } }
                    : current,
            );
            toast.success("Privacy settings saved.");
        },
        onError: (error: Error) => toast.error(error.message || "Could not save privacy settings."),
    });
};

//   export const useUnfollow = () => {
//     return useMutation({
//         mutationKey: ["UNFOLLOW"],
//         mutationFn: async(id:string) => await unfollow(id),
//         onSuccess: () => toast.success("followed")
//     })

// }
