import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../constants/query-keys";
import { getCommonPaymentType } from "../../../api/index";

export const useGetCommonPaymentTypeQuery = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.COMMON_PAYMENT_TYPE],
    queryFn: getCommonPaymentType,
    retry: false,
  });
};
