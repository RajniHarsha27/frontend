"use client";

import { usePipelineHistory } from "@/hooks/usePipeline";
import { LoadingSpinner } from "@/components/LoadingSpinner";

export function PipelineStatusOverview() {
  const { data, isLoading, isError } = usePipelineHistory();

  if (isLoading) {
    return <LoadingSpinner size="md" label="Loading pipeline status…" />;
  }

  if (isError || !data) {
    return (
      <p className="text-sm text-red-600 dark:text-red-400">
        Unable to reach the pipeline service.
      </p>
    );
  }

  const runs = data.runs;
  const active = runs.filter(
    (r) => r.status === "RUNNING" || r.status === "PENDING",
  ).length;
  const succeeded = runs.filter((r) => r.status === "SUCCESS").length;
  const failed = runs.filter(
    (r) => r.status === "FAILED" || r.status === "TIMED_OUT",
  ).length;

  const stats = [
    { label: "Total Runs", value: data.total, color: "text-slate-900 dark:text-white" },
    { label: "Active", value: active, color: "text-blue-600 dark:text-blue-400" },
    { label: "Succeeded", value: succeeded, color: "text-emerald-600 dark:text-emerald-400" },
    { label: "Failed", value: failed, color: "text-red-600 dark:text-red-400" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border border-slate-200 px-4 py-3 dark:border-slate-800"
        >
          <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
