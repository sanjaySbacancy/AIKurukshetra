"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";

import { createFilingAction } from "@/actions/filings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { filingSchema, type FilingInput } from "@/lib/validations/filing";
import type { Database } from "@/types/database";

type Company = Database["public"]["Tables"]["companies"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];

export function FilingForm({
  companies,
  jurisdictions,
}: {
  companies: Company[];
  jurisdictions: Jurisdiction[];
}) {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const form = useForm<FilingInput>({
    resolver: zodResolver(filingSchema),
    defaultValues: {
      filing_ref: "",
      company_id: companies[0]?.id ?? "",
      jurisdiction_id: jurisdictions[0]?.id ?? "",
      period_start: "",
      period_end: "",
      due_date: "",
      notes: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      const result = await createFilingAction(values);
      if (result.error) {
        setFormError(result.error._form?.[0]);
        return;
      }
      toast.success(result.message ?? "Filing prepared.");
      router.push("/filings");
      router.refresh();
    });
  });

  return (
    <Card>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
        <FormField error={form.formState.errors.filing_ref?.message} label="Filing reference">
          <Input {...form.register("filing_ref")} />
        </FormField>
        <FormField error={form.formState.errors.company_id?.message} label="Company">
          <Select {...form.register("company_id")}>
            {companies.map((company) => (
              <option key={company.id} value={company.id}>
                {company.name}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField error={form.formState.errors.jurisdiction_id?.message} label="Jurisdiction">
          <Select {...form.register("jurisdiction_id")}>
            {jurisdictions.map((jurisdiction) => (
              <option key={jurisdiction.id} value={jurisdiction.id}>
                {jurisdiction.name}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField error={form.formState.errors.due_date?.message} label="Due date">
          <Input type="date" {...form.register("due_date")} />
        </FormField>
        <FormField error={form.formState.errors.period_start?.message} label="Period start">
          <Input type="date" {...form.register("period_start")} />
        </FormField>
        <FormField error={form.formState.errors.period_end?.message} label="Period end">
          <Input type="date" {...form.register("period_end")} />
        </FormField>
        <div className="md:col-span-2">
          <FormField error={form.formState.errors.notes?.message} label="Notes">
            <Textarea {...form.register("notes")} />
          </FormField>
        </div>
        {formError ? (
          <p className="md:col-span-2 text-sm text-[var(--color-danger-600)]" role="alert">
            {formError}
          </p>
        ) : null}
        <div className="md:col-span-2 flex justify-end">
          <Button loading={isPending} type="submit">
            Prepare filing
          </Button>
        </div>
      </form>
    </Card>
  );
}
