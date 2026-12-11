import { useMutation, useQuery } from "@tanstack/react-query";
import { getAllPaymentHistories, getAllPaymentHistoriesOfSingleUser, pay } from "../services/payment";
import type { PaymentCheckout } from "../services/payment";

export const usePay = () => {
  return useMutation<PaymentCheckout, Error, number>({
    mutationKey: ["PAYMETNT"],
    mutationFn: async (amount: number) => {
      const result = await pay(amount);
      if (!result.success) throw new Error(result.message);
      return result;
    },
    retry: false,
  });
};



export const useGetAllPaymentHistories = (
  searchTerm: string,
  page = 1,
  limit = 10,
  sort = "-createdAt",
) => {
  return useQuery({
    queryKey: ["PAYMENT_HISTORY", searchTerm, page, limit, sort],
    queryFn: () => getAllPaymentHistories({ searchTerm, page, limit, sort }),
    placeholderData: (previousData) => previousData,
  });
};


export const useGetAllPaymentHistoriesOfSingleUser = (
  searchTerm: string,
  page = 1,
  limit = 6,
  sort = "-createdAt",
) => {
  return useQuery({
    queryKey: ["PAYMENT_SINGLE_HISTORY", searchTerm, page, limit, sort],
    queryFn: () => getAllPaymentHistoriesOfSingleUser({ searchTerm, page, limit, sort }),
    placeholderData: (previousData) => previousData,
  });
};
