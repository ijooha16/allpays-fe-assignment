import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../constants/query-keys";
import { getHealth } from "../../api/index";

export const useGetHealthQuery = () => {
  return useQuery({
    queryKey: [QUERY_KEYS.HEALTH],
    queryFn: getHealth,
    retry: false,
  });
};
