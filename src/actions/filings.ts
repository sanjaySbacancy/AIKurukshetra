"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { filingSchema, type FilingInput } from "@/lib/validations/filing";
import type { ActionResult } from "@/types";

export async function createFilingAction(values: FilingInput): Promise<ActionResult> {
  const parsed = filingSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: { _form: ["Unauthorized."] } };

  const { data: transactions } = await supabase
    .from("transactions")
    .select("amount,tax_amount,is_taxable")
    .eq("company_id", parsed.data.company_id)
    .eq("jurisdiction_id", parsed.data.jurisdiction_id)
    .gte("transaction_date", parsed.data.period_start)
    .lte("transaction_date", parsed.data.period_end);

  const totals = (transactions ?? []).reduce(
    (acc, item) => {
      acc.total_sales += Number(item.amount);
      acc.total_tax += Number(item.tax_amount);
      if (item.is_taxable) acc.taxable_sales += Number(item.amount);
      else acc.exempt_sales += Number(item.amount);
      return acc;
    },
    { total_sales: 0, taxable_sales: 0, exempt_sales: 0, total_tax: 0 },
  );

  const { error } = await supabase.from("tax_returns").insert({
    ...parsed.data,
    notes: parsed.data.notes || null,
    total_sales: Number(totals.total_sales.toFixed(2)),
    taxable_sales: Number(totals.taxable_sales.toFixed(2)),
    exempt_sales: Number(totals.exempt_sales.toFixed(2)),
    total_tax: Number(totals.total_tax.toFixed(2)),
    created_by: user.id,
    status: "prepared",
  });

  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/filings");
  revalidatePath("/dashboard");
  return { success: true, message: "Filing prepared." };
}

export async function submitFilingAction(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("tax_returns")
    .update({
      status: "submitted",
      filed_at: new Date().toISOString(),
      filing_reference: `SUB-${id.slice(0, 8).toUpperCase()}`,
    })
    .eq("id", id);

  if (error) return { error: { _form: [error.message] } };

  revalidatePath(`/filings/${id}`);
  revalidatePath("/filings");
  revalidatePath("/dashboard");
  return { success: true, message: "Filing submitted." };
}
