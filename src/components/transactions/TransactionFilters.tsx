import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Database } from "@/types/database";

type Jurisdiction = Database["public"]["Tables"]["tax_jurisdictions"]["Row"];

export function TransactionFilters({
  jurisdictions,
  searchParams,
}: {
  jurisdictions: Jurisdiction[];
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const search = typeof searchParams.search === "string" ? searchParams.search : "";
  const status = typeof searchParams.status === "string" ? searchParams.status : "all";
  const jurisdiction =
    typeof searchParams.jurisdiction === "string" ? searchParams.jurisdiction : "all";

  return (
    <form className="grid gap-3 rounded-[28px] border border-white/50 bg-white/80 p-4 backdrop-blur md:grid-cols-[1.4fr_0.8fr_1fr_auto]">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[var(--color-ink-500)]" />
        <Input className="pl-10" defaultValue={search} name="search" placeholder="Search transactions" />
      </div>
      <Select defaultValue={status} name="status">
        <option value="all">All statuses</option>
        <option value="pending">Pending</option>
        <option value="calculated">Calculated</option>
        <option value="filed">Filed</option>
        <option value="voided">Voided</option>
      </Select>
      <Select defaultValue={jurisdiction} name="jurisdiction">
        <option value="all">All jurisdictions</option>
        {jurisdictions.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </Select>
      <button
        className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-600)]"
        type="submit"
      >
        Apply
      </button>
    </form>
  );
}
