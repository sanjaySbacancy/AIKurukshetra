import { cache } from "react";

import { createClient } from "@/lib/supabase/server";
import type { DashboardStats } from "@/types";
import type { Database } from "@/types/database";

type Company = Database["public"]["Tables"]["companies"]["Row"];
type Transaction = Database["public"]["Tables"]["transactions"]["Row"];
type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];
type Filing = Database["public"]["Tables"]["tax_returns"]["Row"];
type Exemption = Database["public"]["Tables"]["exemption_certificates"]["Row"];
type Alert = Database["public"]["Tables"]["compliance_alerts"]["Row"];
type Profile = Database["public"]["Tables"]["profiles"]["Row"];
type TaxRate = Database["public"]["Tables"]["tax_rates"]["Row"];

export const getSessionUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
});

export const getProfile = cache(async (): Promise<Profile | null> => {
  const user = await getSessionUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return (data as Profile | null) ?? null;
});

export const getPrimaryCompany = cache(async (): Promise<Company | null> => {
  const supabase = await createClient();
  const { data } = await supabase
    .from("companies")
    .select("*")
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  return (data as Company | null) ?? null;
});

export async function getDashboardStats(companyId: string): Promise<DashboardStats> {
  const supabase = await createClient();
  const [transactionsCountResult, collectedResult, pendingFilingsResult, activeAlertsResult] =
    await Promise.all([
      supabase
        .from("transactions")
        .select("*", { count: "exact", head: true })
        .eq("company_id", companyId),
      supabase.from("transactions").select("tax_amount").eq("company_id", companyId),
      supabase
        .from("tax_returns")
        .select("*", { count: "exact", head: true })
        .eq("company_id", companyId)
        .in("status", ["draft", "prepared"]),
      supabase
        .from("compliance_alerts")
        .select("*", { count: "exact", head: true })
        .eq("company_id", companyId)
        .eq("is_resolved", false),
    ]);

  const totalTaxCollected = (collectedResult.data ?? []).reduce(
    (sum: number, item: Pick<Transaction, "tax_amount">) => sum + Number(item.tax_amount),
    0,
  );

  return {
    totalTransactions: transactionsCountResult.count ?? 0,
    totalTaxCollected,
    pendingFilings: pendingFilingsResult.count ?? 0,
    activeAlerts: activeAlertsResult.count ?? 0,
  };
}

export async function getJurisdictions() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("tax_jurisdictions")
    .select("*")
    .order("type", { ascending: true })
    .order("name", { ascending: true });

  return (data ?? []) as Jurisdiction[];
}

export async function getTaxRatesByJurisdiction() {
  const supabase = await createClient();
  const { data } = await supabase.from("tax_rates").select("*").order("rate", { ascending: false });
  return (data ?? []) as TaxRate[];
}

export async function getTransactions(filters?: {
  companyId?: string;
  jurisdiction?: string;
  search?: string;
  status?: string;
}) {
  const supabase = await createClient();
  let query = supabase.from("transactions").select("*").order("transaction_date", {
    ascending: false,
  });

  if (filters?.companyId) query = query.eq("company_id", filters.companyId);
  if (filters?.jurisdiction) query = query.eq("jurisdiction_id", filters.jurisdiction);
  if (filters?.status && filters.status !== "all") query = query.eq("status", filters.status);
  if (filters?.search) {
    query = query.or(
      `transaction_ref.ilike.%${filters.search}%,description.ilike.%${filters.search}%,customer_name.ilike.%${filters.search}%`,
    );
  }

  const { data } = await query;
  return (data ?? []) as Transaction[];
}

export async function getTransactionById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("transactions").select("*").eq("id", id).maybeSingle();
  return data as Transaction | null;
}

export async function getFilings(companyId?: string) {
  const supabase = await createClient();
  let query = supabase.from("tax_returns").select("*").order("due_date", { ascending: true });
  if (companyId) query = query.eq("company_id", companyId);
  const { data } = await query;
  return (data ?? []) as Filing[];
}

export async function getFilingById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("tax_returns").select("*").eq("id", id).maybeSingle();
  return data as Filing | null;
}

export async function getExemptions(companyId?: string) {
  const supabase = await createClient();
  let query = supabase
    .from("exemption_certificates")
    .select("*")
    .order("issue_date", { ascending: false });
  if (companyId) query = query.eq("company_id", companyId);
  const { data } = await query;
  return (data ?? []) as Exemption[];
}

export async function getAlerts(companyId?: string) {
  const supabase = await createClient();
  let query = supabase
    .from("compliance_alerts")
    .select("*")
    .order("due_date", { ascending: true, nullsFirst: false });
  if (companyId) query = query.eq("company_id", companyId);
  const { data } = await query;
  return (data ?? []) as Alert[];
}

export async function getJurisdictionById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("tax_jurisdictions")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  return data as Jurisdiction | null;
}

export async function getExemptionById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("exemption_certificates")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  return data as Exemption | null;
}
