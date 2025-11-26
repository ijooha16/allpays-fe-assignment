import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../constants/query-keys";
import { getMerchantsList } from "../../../api/index";

export const useGetMerchantsListQuery = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.MERCHANTS_LIST],
    queryFn: getMerchantsList,
    retry: false,
  });
};
