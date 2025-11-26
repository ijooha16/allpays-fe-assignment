import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../../constants/query-keys";
import { getPaymentsList } from "../../../api/index";

export const useGetPaymentsList = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.PAYMENTS_LIST],
    queryFn: getPaymentsList,
    retry: false,
  });
};
