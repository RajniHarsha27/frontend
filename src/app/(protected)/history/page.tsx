import { RunHistoryTable } from "@/features/pipeline/RunHistoryTable";

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
          Run History
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Browse all past and ongoing pipeline runs.
        </p>
      </div>

      <RunHistoryTable />
    </div>
  );
}
