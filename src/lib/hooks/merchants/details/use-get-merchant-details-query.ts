import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../constants/query-keys";
import { getMerchantDetails } from "../../../api/index";

export const useGetMerchantDetailsQuery = (mchtCode?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.MERCHANT_DETAILS, mchtCode],
    queryFn: () => getMerchantDetails(mchtCode!),
    enabled: !!mchtCode,
    retry: false,
  });
};
