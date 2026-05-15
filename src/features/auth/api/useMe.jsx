import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/shared/constants/query-keys";
import { getCurrentUser } from "../services/auth.services";
import { useMount } from "@/shared/hooks/useMount";

export const useMe = () => {
  const mounted = useMount();
  const isLoggedIn = mounted && localStorage.getItem("isLoggedIn") === "true";

  return useQuery({
    queryKey: queryKeys.me,
    queryFn: async () => getCurrentUser(),
    enabled: isLoggedIn,
    retry: false,
  });
};
