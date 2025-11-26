import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../constants/query-keys";
import { getCommonPaymentStatus } from "../../../api/index";

export const useGetCommonPaymentStatusQuery = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.COMMON_PAYMENT_STATUS],
    queryFn: getCommonPaymentStatus,
    retry: false,
  });
};
