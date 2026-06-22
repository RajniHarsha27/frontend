"use client";

import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./AuthProvider";
import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <QueryProvider>
        <ThemeProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              className:
                "!bg-white !text-slate-900 dark:!bg-slate-800 dark:!text-slate-100 !border !border-slate-200 dark:!border-slate-700",
              duration: 4000,
            }}
          />
        </ThemeProvider>
      </QueryProvider>
    </AuthProvider>
  );
}
