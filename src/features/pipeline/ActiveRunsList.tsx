"use client";

import Link from "next/link";
import { usePipelineHistory } from "@/hooks/usePipeline";
import { StatusBadge } from "@/components/StatusBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { formatDuration } from "@/lib/utils";

export function ActiveRunsList() {
  const { data, isLoading, isError } = usePipelineHistory();

  const activeRuns =
    data?.runs.filter(
      (run) => run.status === "RUNNING" || run.status === "PENDING",
    ) ?? [];

  if (isLoading) {
    return <LoadingSpinner size="md" label="Loading active runs…" />;
  }

  if (isError) {
    return (
      <p className="text-sm text-red-600 dark:text-red-400">
        Failed to load active runs.
      </p>
    );
  }

  if (activeRuns.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        No pipelines are currently running.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {activeRuns.map((run) => (
        <li key={run.runId}>
          <Link
            href={`/history/${run.runId}`}
            className="flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 transition hover:border-blue-300 hover:bg-blue-50/50 dark:border-slate-800 dark:hover:border-blue-700 dark:hover:bg-blue-950/30"
          >
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                {run.jobName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Run {run.runId} · started {formatDuration(null, run.startedAt)}{" "}
                ago
              </p>
            </div>
            <StatusBadge status={run.status} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
