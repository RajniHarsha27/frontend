import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const SIZE_CLASSES: Record<NonNullable<LoadingSpinnerProps["size"]>, string> = {
  sm: "h-4 w-4 border-2",
  md: "h-6 w-6 border-2",
  lg: "h-10 w-10 border-[3px]",
};

export function LoadingSpinner({
  size = "md",
  className,
  label,
}: LoadingSpinnerProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} role="status">
      <span
        className={cn(
          "inline-block animate-spin rounded-full border-slate-300 border-t-blue-600 dark:border-slate-700 dark:border-t-blue-500",
          SIZE_CLASSES[size],
        )}
      />
      {label && (
        <span className="text-sm text-slate-600 dark:text-slate-400">
          {label}
        </span>
      )}
      <span className="sr-only">Loading</span>
    </div>
  );
}
