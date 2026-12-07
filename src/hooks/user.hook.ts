import { useQuery} from "@tanstack/react-query";
import { getDBStoredUser } from "../services/authService";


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

//   export const useUnfollow = () => {
//     return useMutation({
//         mutationKey: ["UNFOLLOW"],
//         mutationFn: async(id:string) => await unfollow(id),
//         onSuccess: () => toast.success("followed")
//     })

// }
