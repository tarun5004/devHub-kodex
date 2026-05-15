import { AuthProvider } from "@/features/auth/context/AuthContext";
import { QueryProvider } from "./react-query";
import { Toaster } from "@/shared/components/ui/sonner";

export function QueryProviders({ children }) {
  return (
    <QueryProvider>
      <AuthProvider>{children}</AuthProvider>
      <Toaster />
    </QueryProvider>
  );
}
