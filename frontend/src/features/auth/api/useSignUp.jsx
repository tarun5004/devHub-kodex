import { useMutation } from "@tanstack/react-query";
import { queryKeys } from "@/shared/constants/query-keys";
import { signUp } from "../services/auth.services";
import { handleApiError } from "@/shared/utils/error.utils";
import { toast } from "sonner";

export const useSignUp = () => {
  return useMutation({
    mutationKey: queryKeys.signUp,
    mutationFn: async (data) => signUp(data),
    onMutate: () => {
      toast.loading("Signing up...", { id: queryKeys.signUp });
    },
    onSuccess: (res) => {
      toast.success(res?.message || "Signed up successfully!");
    },
    onError: (error) => {
      handleApiError(
        error,
        "An error occurred while signing up. Please try again.",
      );
    },
    onSettled: () => {
      toast.dismiss(queryKeys.signUp);
    },
  });
};
