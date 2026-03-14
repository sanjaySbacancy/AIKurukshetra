import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Spinner } from "./spinner";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-brand-500)] text-white shadow-[0_12px_30px_rgba(9,88,217,0.22)] hover:bg-[var(--color-brand-600)]",
  secondary:
    "bg-white/85 text-[var(--color-ink-900)] ring-1 ring-[var(--color-border)] hover:bg-white",
  ghost: "bg-transparent text-[var(--color-ink-700)] hover:bg-white/70",
  danger: "bg-[var(--color-danger-500)] text-white hover:bg-[var(--color-danger-600)]",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: ButtonVariant;
  leftIcon?: ReactNode;
}

export function Button({
  children,
  className,
  disabled,
  leftIcon,
  loading,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-500)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)] disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className,
      )}
      disabled={disabled || loading}
      type={type}
      {...props}
    >
      {loading ? <Spinner className="h-4 w-4" /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}
