"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { exemptionSchema, type ExemptionInput } from "@/lib/validations/exemption";
import type { ActionResult } from "@/types";

export async function createExemptionAction(values: ExemptionInput): Promise<ActionResult> {
  const parsed = exemptionSchema.safeParse(values);
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: { _form: ["Unauthorized."] } };

  const { error } = await supabase.from("exemption_certificates").insert({
    ...parsed.data,
    customer_email: parsed.data.customer_email || null,
    expiry_date: parsed.data.expiry_date || null,
    notes: parsed.data.notes || null,
    created_by: user.id,
  });

  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/exemptions");
  revalidatePath("/dashboard");
  return { success: true, message: "Exemption certificate added." };
}

export async function deleteExemptionAction(id: string): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("exemption_certificates").delete().eq("id", id);
  if (error) return { error: { _form: [error.message] } };

  revalidatePath("/exemptions");
  return { success: true, message: "Exemption removed." };
}
