import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/shared/constants/query-keys";
import { signOut } from "../services/auth.services";
import { handleApiError } from "@/shared/utils/error.utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const useSignOut = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: queryKeys.signOut,
    mutationFn: async () => signOut(),
    onMutate: () => {
      toast.loading("Signing out...", { id: queryKeys.signOut });
    },
    onSuccess: () => {
      toast.success("Signed out successfully!");
      localStorage.removeItem("isLoggedIn");
      queryClient.setQueryData(queryKeys.me, null);
      router.push("/");
    },
    onError: (error) => {
      handleApiError(
        error,
        "An error occurred while signing out. Please try again.",
      );
    },
    onSettled: () => {
      toast.dismiss(queryKeys.signOut);
    },
  });
};
