import Link from "next/link";
import { RunDetails } from "@/features/pipeline/RunDetails";
import { RunTimeline } from "@/features/pipeline/RunTimeline";
import { RunLogs } from "@/features/pipeline/RunLogs";

export default async function RunDetailsPage({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = await params;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link
        href="/history"
        className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          className="h-4 w-4"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to history
      </Link>

      <RunDetails runId={runId} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <RunTimeline runId={runId} />
        </div>
        <div className="lg:col-span-2">
          <RunLogs runId={runId} />
        </div>
      </div>
    </div>
  );
}
