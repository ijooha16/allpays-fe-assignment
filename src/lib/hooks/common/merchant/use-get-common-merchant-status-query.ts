import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../constants/query-keys";
import { getCommonMerchantStatus } from "../../../api/index";

export const useGetCommonMerchantStatusQuery = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.COMMON_MERCHANT_STATUS],
    queryFn: getCommonMerchantStatus,
    retry: false,
  });
};
