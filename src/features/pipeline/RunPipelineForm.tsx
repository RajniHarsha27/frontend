"use client";

import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRunPipeline } from "@/hooks/usePipeline";
import { LoadingSpinner } from "@/components/LoadingSpinner";

const runPipelineSchema = z.object({
  parameters: z.array(
    z.object({
      key: z.string().min(1, "Key is required"),
      value: z.string(),
    }),
  ),
});

type RunPipelineFormValues = z.infer<typeof runPipelineSchema>;

export function RunPipelineForm() {
  const [showParameters, setShowParameters] = useState(false);
  const { mutate, isPending } = useRunPipeline();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RunPipelineFormValues>({
    resolver: zodResolver(runPipelineSchema),
    defaultValues: { parameters: [] },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "parameters",
  });

  const onSubmit = (values: RunPipelineFormValues) => {
    const parameters = values.parameters.reduce<Record<string, string>>(
      (acc, { key, value }) => {
        acc[key] = value;
        return acc;
      },
      {},
    );
    mutate(Object.keys(parameters).length ? parameters : undefined, {
      onSuccess: () => {
        reset({ parameters: [] });
        setShowParameters(false);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-end gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setShowParameters((open) => !open)}
          className="text-sm font-medium text-slate-500 underline-offset-2 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-white"
        >
          {showParameters ? "Hide parameters" : "Run with parameters"}
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isPending ? (
            <>
              <LoadingSpinner size="sm" />
              Starting run…
            </>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
              </svg>
              Run Pipeline
            </>
          )}
        </button>
      </div>

      {showParameters && (
        <div className="w-full rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <div className="space-y-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex items-start gap-2">
                <div className="flex-1">
                  <input
                    {...register(`parameters.${index}.key`)}
                    placeholder="Parameter key"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                  />
                  {errors.parameters?.[index]?.key && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.parameters[index]?.key?.message}
                    </p>
                  )}
                </div>
                <input
                  {...register(`parameters.${index}.value`)}
                  placeholder="Value"
                  className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  aria-label="Remove parameter"
                  className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="h-4 w-4"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => append({ key: "", value: "" })}
            className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            + Add parameter
          </button>
        </div>
      )}
    </form>
  );
}
