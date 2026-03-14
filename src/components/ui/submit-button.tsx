"use client";

import { useFormStatus } from "react-dom";

import { Button } from "./button";

export function SubmitButton({
  children,
  variant,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
}) {
  const { pending } = useFormStatus();
  return (
    <Button loading={pending} type="submit" variant={variant}>
      {children}
    </Button>
  );
}
