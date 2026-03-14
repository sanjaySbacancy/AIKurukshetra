"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  createTransactionAction,
  updateTransactionAction,
} from "@/actions/transactions";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PRODUCT_CATEGORIES, TRANSACTION_STATUSES } from "@/lib/constants";
import { transactionSchema, type TransactionInput } from "@/lib/validations/transaction";
import type { Database } from "@/types/database";

type Company = Database["public"]["Tables"]["companies"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];
type Exemption = Database["public"]["Tables"]["exemption_certificates"]["Row"];
type Transaction = Database["public"]["Tables"]["transactions"]["Row"];

export function TransactionForm({
  companies,
  exemptions,
  jurisdictions,
  transaction,
}: {
  companies: Company[];
  exemptions: Exemption[];
  jurisdictions: Jurisdiction[];
  transaction?: Transaction | null;
}) {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const [isPending, startTransition] = useTransition();
  const form = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      transaction_ref: transaction?.transaction_ref ?? "",
      company_id: transaction?.company_id ?? companies[0]?.id ?? "",
      jurisdiction_id: transaction?.jurisdiction_id ?? jurisdictions[0]?.id ?? "",
      amount: transaction ? Number(transaction.amount) : 0,
      currency: transaction?.currency ?? "USD",
      transaction_date: transaction?.transaction_date ?? new Date().toISOString().slice(0, 10),
      product_category:
        (transaction?.product_category as TransactionInput["product_category"]) ?? "general",
      description: transaction?.description ?? "",
      customer_name: transaction?.customer_name ?? "",
      customer_email: transaction?.customer_email ?? "",
      is_taxable: transaction?.is_taxable ?? true,
      exemption_id: transaction?.exemption_id ?? null,
      status: (transaction?.status as TransactionInput["status"]) ?? "pending",
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setFormError(undefined);
    startTransition(async () => {
      const result = transaction
        ? await updateTransactionAction(transaction.id, values)
        : await createTransactionAction(values);
      if (result.error) {
        setFormError(result.error._form?.[0]);
        return;
      }

      toast.success(result.message ?? "Saved.");
      router.push(transaction ? `/transactions/${transaction.id}` : "/transactions");
      router.refresh();
    });
  });

  return (
    <Card>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={onSubmit}>
        <FormField error={form.formState.errors.transaction_ref?.message} label="Reference">
          <Input {...form.register("transaction_ref")} />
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
        <FormField error={form.formState.errors.amount?.message} label="Amount">
          <Input step="0.01" type="number" {...form.register("amount", { valueAsNumber: true })} />
        </FormField>
        <FormField
          error={form.formState.errors.transaction_date?.message}
          label="Transaction date"
        >
          <Input type="date" {...form.register("transaction_date")} />
        </FormField>
        <FormField error={form.formState.errors.product_category?.message} label="Category">
          <Select {...form.register("product_category")}>
            {PRODUCT_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField error={form.formState.errors.status?.message} label="Status">
          <Select {...form.register("status")}>
            {TRANSACTION_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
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
        <FormField label="Exemption certificate">
          <Controller
            control={form.control}
            name="exemption_id"
            render={({ field }) => (
              <Select
                onChange={(event) => field.onChange(event.target.value || null)}
                value={field.value ?? ""}
              >
                <option value="">No exemption</option>
                {exemptions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.certificate_number}
                  </option>
                ))}
              </Select>
            )}
          />
        </FormField>
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white px-4">
          <Controller
            control={form.control}
            name="is_taxable"
            render={({ field }) => (
              <>
                <input
                  checked={field.value}
                  className="h-4 w-4"
                  onChange={(event) => field.onChange(event.target.checked)}
                  type="checkbox"
                />
                <span className="text-sm font-medium text-[var(--color-ink-800)]">
                  Taxable transaction
                </span>
              </>
            )}
          />
        </div>
        <div className="md:col-span-2">
          <FormField error={form.formState.errors.description?.message} label="Description">
            <Textarea {...form.register("description")} />
          </FormField>
        </div>
        {formError ? (
          <p className="md:col-span-2 text-sm text-[var(--color-danger-600)]" role="alert">
            {formError}
          </p>
        ) : null}
        <div className="md:col-span-2 flex justify-end">
          <Button loading={isPending} type="submit">
            {transaction ? "Update transaction" : "Create transaction"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
