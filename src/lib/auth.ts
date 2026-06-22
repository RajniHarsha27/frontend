import NextAuth from "next-auth";
import type { JWT } from "next-auth/jwt";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";

interface AppJWT extends JWT {
  idToken?: string;
  refreshToken?: string;
  idTokenExpires?: number;
  userId?: string;
  error?: "RefreshAccessTokenError";
}

// MVP auth model: Entra ID is used purely for authentication. We forward the
// OIDC ID token (aud = our own client ID) to the backend as the bearer
// credential instead of provisioning a custom API scope/access token.
async function refreshTokens(refreshToken: string) {
  const tenantId = process.env.AZURE_AD_TENANT_ID;
  const response = await fetch(
    `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: process.env.AZURE_AD_CLIENT_ID ?? "",
        client_secret: process.env.AZURE_AD_CLIENT_SECRET ?? "",
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
    },
  );

  if (!response.ok) {
    throw new Error("Failed to refresh tokens");
  }

  return response.json() as Promise<{
    id_token: string;
    refresh_token?: string;
    expires_in: number;
  }>;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    MicrosoftEntraID({
      clientId: process.env.AZURE_AD_CLIENT_ID,
      clientSecret: process.env.AZURE_AD_CLIENT_SECRET,
      issuer: `https://login.microsoftonline.com/${process.env.AZURE_AD_TENANT_ID}/v2.0`,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/",
  },
  callbacks: {
    async jwt({ token, account, user }) {
      const appToken = token as AppJWT;

      // Initial sign-in: persist tokens from the Azure AD account.
      if (account && user) {
        return {
          ...appToken,
          idToken: account.id_token,
          refreshToken: account.refresh_token,
          idTokenExpires: account.expires_at
            ? account.expires_at * 1000
            : undefined,
          userId: user.id,
        };
      }

      // Subsequent requests: return the existing token if it's still valid.
      if (appToken.idTokenExpires && Date.now() < appToken.idTokenExpires) {
        return appToken;
      }

      // ID token has expired, try to refresh it.
      if (!appToken.refreshToken) {
        return appToken;
      }

      try {
        const refreshed = await refreshTokens(appToken.refreshToken);
        return {
          ...appToken,
          idToken: refreshed.id_token,
          refreshToken: refreshed.refresh_token ?? appToken.refreshToken,
          idTokenExpires: Date.now() + refreshed.expires_in * 1000,
        };
      } catch {
        return { ...appToken, error: "RefreshAccessTokenError" as const };
      }
    },
    async session({ session, token }) {
      const appToken = token as AppJWT;
      session.idToken = appToken.idToken;
      session.error = appToken.error;
      if (session.user) {
        session.user.id = appToken.userId ?? appToken.sub ?? "";
      }
      return session;
    },
  },
});
