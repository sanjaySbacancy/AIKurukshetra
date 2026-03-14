"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

export function LoginForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setFormError(undefined);
    startTransition(async () => {
      const result = await loginAction(values);
      if (result.error) {
        setFormError(result.error._form?.[0]);
        return;
      }

      toast.success(result.message ?? "Logged in.");
      router.push("/dashboard");
      router.refresh();
    });
  });

  return (
    <Card className="w-full max-w-xl">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-700)]">
          Welcome back
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Access your compliance command center
        </h1>
        <p className="text-sm leading-7 text-[var(--color-ink-600)]">
          Use your email and password to manage filings, tax rates, and jurisdiction
          workflows.
        </p>
      </div>

      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <FormField error={form.formState.errors.email?.message} label="Email">
          <Input autoComplete="email" placeholder="finance@company.com" {...form.register("email")} />
        </FormField>
        <FormField error={form.formState.errors.password?.message} label="Password">
          <Input
            autoComplete="current-password"
            placeholder="Minimum 8 characters"
            type="password"
            {...form.register("password")}
          />
        </FormField>
        {formError ? (
          <p className="text-sm text-[var(--color-danger-600)]" role="alert">
            {formError}
          </p>
        ) : null}
        <Button className="w-full" loading={isPending} type="submit">
          Log in
        </Button>
      </form>

      <p className="mt-6 text-sm text-[var(--color-ink-600)]">
        Need an account?{" "}
        <Link className="font-semibold text-[var(--color-brand-700)]" href="/register">
          Register now
        </Link>
      </p>
    </Card>
  );
}
