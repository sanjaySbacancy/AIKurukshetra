"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { transactionSchema, type TransactionInput } from "@/lib/validations/transaction";
import type { ActionResult } from "@/types";

async function resolveTaxAmount(
  companyId: string,
  jurisdictionId: string,
  amount: number,
  isTaxable: boolean,
  exemptionId?: string | null,
) {
  if (!isTaxable || exemptionId) return 0;

  const supabase = await createClient();
  const { data: company } = await supabase.from("companies").select("currency").eq("id", companyId).single();
  void company;
  const { data: rate } = await supabase
    .from("tax_rates")
    .select("rate")
    .eq("jurisdiction_id", jurisdictionId)
    .order("effective_date", { ascending: false })
    .limit(1)
    .maybeSingle();

  const pct = Number(rate?.rate ?? 0);
  return Number(((amount * pct) / 100).toFixed(2));
}

export async function createTransactionAction(values: TransactionInput): Promise<ActionResult> {
  const parsed = transactionSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: { _form: ["Unauthorized."] } };

  const taxAmount = await resolveTaxAmount(
    parsed.data.company_id,
    parsed.data.jurisdiction_id,
    parsed.data.amount,
    parsed.data.is_taxable,
    parsed.data.exemption_id,
  );

  const { error } = await supabase.from("transactions").insert({
    ...parsed.data,
    tax_amount: taxAmount,
    exemption_id: parsed.data.exemption_id || null,
    customer_email: parsed.data.customer_email || null,
    created_by: user.id,
  });

  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/dashboard");
  revalidatePath("/transactions");
  return { success: true, message: "Transaction created." };
}

export async function updateTransactionAction(
  id: string,
  values: TransactionInput,
): Promise<ActionResult> {
  const parsed = transactionSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const taxAmount = await resolveTaxAmount(
    parsed.data.company_id,
    parsed.data.jurisdiction_id,
    parsed.data.amount,
    parsed.data.is_taxable,
    parsed.data.exemption_id,
  );

  const supabase = await createClient();
  const { error } = await supabase
    .from("transactions")
    .update({
      ...parsed.data,
      tax_amount: taxAmount,
      exemption_id: parsed.data.exemption_id || null,
      customer_email: parsed.data.customer_email || null,
    })
    .eq("id", id);

  if (error) return { error: { _form: [error.message] } };

  revalidatePath(`/transactions/${id}`);
  revalidatePath("/transactions");
  revalidatePath("/dashboard");
  return { success: true, message: "Transaction updated." };
}

export async function deleteTransactionAction(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("transactions").delete().eq("id", id);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/transactions");
  revalidatePath("/dashboard");
  return { success: true, message: "Transaction deleted." };
}
