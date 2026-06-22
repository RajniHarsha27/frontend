"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { LoadingSpinner } from "@/components/LoadingSpinner";

interface SignInButtonProps {
  callbackUrl?: string;
}

export function SignInButton({ callbackUrl = "/dashboard" }: SignInButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("microsoft-entra-id", { callbackUrl });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSignIn}
      disabled={isLoading}
      className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#2f2f2f] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1f1f1f] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {isLoading ? (
        <LoadingSpinner size="sm" />
      ) : (
        <svg width="20" height="20" viewBox="0 0 21 21" aria-hidden="true">
          <rect x="1" y="1" width="9" height="9" fill="#f25022" />
          <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
          <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
          <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
        </svg>
      )}
      <span>{isLoading ? "Signing in…" : "Sign in with Microsoft"}</span>
    </button>
  );
}
