import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PipelineCardProps {
  title: string;
  description?: string | null;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function PipelineCard({
  title,
  description,
  children,
  action,
  className,
}: PipelineCardProps) {
  return (
    <section
      className={cn(
        "rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {children && <div className="mt-4">{children}</div>}
    </section>
  );
}
