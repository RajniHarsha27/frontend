import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  getPipelineHistory,
  getPipelineLogs,
  getPipelineRun,
  runPipeline,
} from "@/services/pipelineService";

export const pipelineKeys = {
  all: ["pipeline"] as const,
  history: () => [...pipelineKeys.all, "history"] as const,
  run: (runId: string) => [...pipelineKeys.all, "run", runId] as const,
  logs: (runId: string) => [...pipelineKeys.all, "logs", runId] as const,
};

export function usePipelineHistory() {
  return useQuery({
    queryKey: pipelineKeys.history(),
    queryFn: getPipelineHistory,
    refetchInterval: 15_000,
  });
}

export function usePipelineRun(runId: string) {
  return useQuery({
    queryKey: pipelineKeys.run(runId),
    queryFn: () => getPipelineRun(runId),
    enabled: Boolean(runId),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status === "RUNNING" || status === "PENDING" ? 5_000 : false;
    },
  });
}

export function usePipelineLogs(runId: string) {
  return useQuery({
    queryKey: pipelineKeys.logs(runId),
    queryFn: () => getPipelineLogs(runId),
    enabled: Boolean(runId),
  });
}

export function useRunPipeline() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (parameters?: Record<string, string>) =>
      runPipeline(parameters),
    onSuccess: (data) => {
      toast.success(`Pipeline run ${data.runId} started successfully`);
      queryClient.invalidateQueries({ queryKey: pipelineKeys.history() });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to start pipeline run");
    },
  });
}
