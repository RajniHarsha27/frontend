import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { SignInButton } from "@/features/auth/SignInButton";

export default async function LoginPage() {
  const session = await auth();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 px-4 dark:from-slate-950 dark:to-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            DB
          </span>
          <h1 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">
            Databricks Pipeline Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in with your organization account to trigger and monitor
            Databricks pipeline runs.
          </p>
        </div>

        <div className="mt-8">
          <SignInButton />
        </div>

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          By signing in you agree to your organization&apos;s acceptable use
          policy.
        </p>
      </div>
    </div>
  );
}
