"use client";

import { usePipelineRun } from "@/hooks/usePipeline";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { PipelineCard } from "@/components/PipelineCard";
import { formatDateTime } from "@/lib/utils";
import type { PipelineRunStatus } from "@/types/pipeline";

interface RunTimelineProps {
  runId: string;
}

const TERMINAL_STATUSES: PipelineRunStatus[] = [
  "SUCCESS",
  "FAILED",
  "CANCELLED",
  "TIMED_OUT",
];

export function RunTimeline({ runId }: RunTimelineProps) {
  const { data: run, isLoading } = usePipelineRun(runId);

  if (isLoading || !run) {
    return (
      <PipelineCard title="Timeline">
        <LoadingSpinner size="md" />
      </PipelineCard>
    );
  }

  const isTerminal = TERMINAL_STATUSES.includes(run.status);

  const steps = [
    {
      label: "Queued",
      timestamp: run.startedAt,
      done: true,
    },
    {
      label: "Running",
      timestamp: run.startedAt,
      done: true,
    },
    {
      label: isTerminal ? run.status.replace("_", " ") : "In progress",
      timestamp: run.completedAt,
      done: isTerminal,
      isFinal: true,
      failed: run.status === "FAILED" || run.status === "TIMED_OUT",
    },
  ];

  return (
    <PipelineCard title="Timeline">
      <ol className="space-y-6">
        {steps.map((step, index) => (
          <li key={step.label} className="relative flex gap-4">
            <div className="flex flex-col items-center">
              <span
                className={`flex h-3 w-3 shrink-0 rounded-full ${
                  step.failed
                    ? "bg-red-500"
                    : step.done
                      ? "bg-emerald-500"
                      : "animate-pulse bg-blue-500"
                }`}
              />
              {index < steps.length - 1 && (
                <span className="mt-1 h-full w-px flex-1 bg-slate-200 dark:bg-slate-800" />
              )}
            </div>
            <div className="pb-6">
              <p className="text-sm font-medium capitalize text-slate-900 dark:text-white">
                {step.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {step.timestamp ? formatDateTime(step.timestamp) : "Pending"}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </PipelineCard>
  );
}
