"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";

import { createExemptionAction } from "@/actions/exemptions";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { EXEMPTION_TYPES } from "@/lib/constants";
import { exemptionSchema, type ExemptionInput } from "@/lib/validations/exemption";
import type { Database } from "@/types/database";

type Company = Database["public"]["Tables"]["companies"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];

export function ExemptionForm({
  companies,
  jurisdictions,
}: {
  companies: Company[];
  jurisdictions: Jurisdiction[];
}) {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const form = useForm<ExemptionInput>({
    resolver: zodResolver(exemptionSchema),
    defaultValues: {
      certificate_number: "",
      company_id: companies[0]?.id ?? "",
      customer_name: "",
      customer_email: "",
      jurisdiction_id: jurisdictions[0]?.id ?? "",
      exemption_type: "resale",
      issue_date: "",
      expiry_date: "",
      notes: "",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      const result = await createExemptionAction(values);
      if (result.error) {
        setFormError(result.error._form?.[0]);
        return;
      }
      toast.success(result.message ?? "Added.");
      router.refresh();
      form.reset();
    });
  });

  return (
    <Card>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
        <FormField
          error={form.formState.errors.certificate_number?.message}
          label="Certificate number"
        >
          <Input {...form.register("certificate_number")} />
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
        <FormField error={form.formState.errors.customer_name?.message} label="Customer name">
          <Input {...form.register("customer_name")} />
        </FormField>
        <FormField
          error={form.formState.errors.customer_email?.message}
          label="Customer email"
        >
          <Input {...form.register("customer_email")} />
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
        <FormField error={form.formState.errors.exemption_type?.message} label="Type">
          <Select {...form.register("exemption_type")}>
            {EXEMPTION_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField error={form.formState.errors.issue_date?.message} label="Issue date">
          <Input type="date" {...form.register("issue_date")} />
        </FormField>
        <FormField error={form.formState.errors.expiry_date?.message} label="Expiry date">
          <Input type="date" {...form.register("expiry_date")} />
        </FormField>
        <div className="md:col-span-2">
          <FormField error={form.formState.errors.notes?.message} label="Notes">
            <Textarea {...form.register("notes")} />
          </FormField>
        </div>
        {formError ? (
          <p className="md:col-span-2 text-sm text-[var(--color-danger-600)]">{formError}</p>
        ) : null}
        <div className="md:col-span-2 flex justify-end">
          <Button loading={isPending} type="submit">
            Add exemption
          </Button>
        </div>
      </form>
    </Card>
  );
}
