"use client";

import { usePipelineRun } from "@/hooks/usePipeline";
import { StatusBadge } from "@/components/StatusBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { PipelineCard } from "@/components/PipelineCard";
import { formatDateTime, formatDuration } from "@/lib/utils";

interface RunDetailsProps {
  runId: string;
}

export function RunDetails({ runId }: RunDetailsProps) {
  const { data: run, isLoading, isError, error } = usePipelineRun(runId);

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size="lg" label="Loading run details…" />
      </div>
    );
  }

  if (isError || !run) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/40">
        <p className="text-sm text-red-700 dark:text-red-300">
          {error?.message ?? "Failed to load run details."}
        </p>
      </div>
    );
  }

  const fields = [
    { label: "Run ID", value: run.runId },
    { label: "Job ID", value: run.jobId },
    { label: "Job Name", value: run.jobName },
    { label: "Triggered By", value: run.triggeredBy },
    { label: "Cluster", value: run.clusterId ?? "—" },
    { label: "Started", value: formatDateTime(run.startedAt) },
    { label: "Completed", value: formatDateTime(run.completedAt) },
    {
      label: "Duration",
      value: formatDuration(run.durationMs, run.startedAt, run.completedAt),
    },
  ];

  return (
    <PipelineCard
      title={`Run ${run.runId}`}
      description={run.jobName}
      action={<StatusBadge status={run.status} />}
    >
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((field) => (
          <div key={field.label}>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {field.label}
            </dt>
            <dd className="mt-1 break-all text-sm text-slate-900 dark:text-slate-100">
              {field.value}
            </dd>
          </div>
        ))}
      </dl>

      {run.errorMessage && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {run.errorMessage}
        </div>
      )}
    </PipelineCard>
  );
}
