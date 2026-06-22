import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    idToken?: string;
    error?: "RefreshAccessTokenError";
    user: {
      id?: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    idToken?: string;
    idTokenExpires?: number;
    refreshToken?: string;
    userId?: string;
    error?: "RefreshAccessTokenError";
  }
}
