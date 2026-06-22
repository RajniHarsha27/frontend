import { useSession } from "next-auth/react";

export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user,
    idToken: session?.idToken,
    isAuthenticated: status === "authenticated",
    isLoading: status === "loading",
  };
}
