"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";

export function RegisterForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setFormError(undefined);
    startTransition(async () => {
      const result = await registerAction(values);
      if (result.error) {
        setFormError(result.error._form?.[0]);
        return;
      }

      toast.success(result.message ?? "Account created.");
      router.push("/dashboard");
      router.refresh();
    });
  });

  return (
    <Card className="w-full max-w-xl">
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-700)]">
          Create account
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-ink-900)]">
          Launch TaxFlow Pro for your finance team
        </h1>
      </div>

      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <FormField error={form.formState.errors.full_name?.message} label="Full name">
          <Input placeholder="Alex Carter" {...form.register("full_name")} />
        </FormField>
        <FormField error={form.formState.errors.email?.message} label="Email">
          <Input autoComplete="email" placeholder="finance@company.com" {...form.register("email")} />
        </FormField>
        <FormField error={form.formState.errors.password?.message} label="Password">
          <Input type="password" {...form.register("password")} />
        </FormField>
        <FormField
          error={form.formState.errors.confirmPassword?.message}
          label="Confirm password"
        >
          <Input type="password" {...form.register("confirmPassword")} />
        </FormField>
        {formError ? (
          <p className="text-sm text-[var(--color-danger-600)]" role="alert">
            {formError}
          </p>
        ) : null}
        <Button className="w-full" loading={isPending} type="submit">
          Create account
        </Button>
      </form>

      <p className="mt-6 text-sm text-[var(--color-ink-600)]">
        Already have access?{" "}
        <Link className="font-semibold text-[var(--color-brand-700)]" href="/login">
          Log in
        </Link>
      </p>
    </Card>
  );
}
