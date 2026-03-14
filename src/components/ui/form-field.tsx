import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export function FormField({
  children,
  description,
  error,
  inputId,
  label,
}: {
  children: ReactNode;
  description?: string;
  error?: string;
  inputId?: string;
  label: string;
}) {
  const generatedId = useId().replace(/:/g, "");
  const fieldId = inputId ?? `field-${generatedId}`;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = `${fieldId}-error`;
  const describedBy = [descriptionId, error ? errorId : undefined]
    .filter(Boolean)
    .join(" ");

  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        "aria-describedby": describedBy || undefined,
        "aria-invalid": error ? true : undefined,
        id: fieldId,
      })
    : children;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-[var(--color-ink-800)]" htmlFor={fieldId}>
        {label}
      </label>
      {control}
      {description ? (
        <p className="text-xs text-[var(--color-ink-500)]" id={descriptionId}>
          {description}
        </p>
      ) : null}
      <p
        className={cn(
          "min-h-5 text-sm text-[var(--color-danger-600)]",
          !error && "opacity-0",
        )}
        id={errorId}
        role="alert"
      >
        {error ?? "placeholder"}
      </p>
    </div>
  );
}
