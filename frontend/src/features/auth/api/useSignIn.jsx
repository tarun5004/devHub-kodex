import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signIn } from "../services/auth.services";
import { queryKeys } from "@/shared/constants/query-keys";
import { handleApiError } from "@/shared/utils/error.utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const useSignIn = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: queryKeys.signIn,
    mutationFn: async (data) => signIn(data),
    onMutate: () => {
      toast.loading("Signing in...", { id: queryKeys.signIn });
    },
    onSuccess: (data) => {
      toast.success("Signed in successfully!");
      localStorage.setItem("isLoggedIn", "true");
      queryClient.setQueryData(queryKeys.me, data);
      router.push("/dashboard");
    },
    onError: (error) => {
      handleApiError(
        error,
        "An error occurred while signing in. Please try again.",
      );
    },
    onSettled: () => {
      toast.dismiss(queryKeys.signIn);
    },
  });
};
