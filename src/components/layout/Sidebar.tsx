"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileSpreadsheet,
  FolderKanban,
  Globe2,
  LayoutDashboard,
  ReceiptText,
  ShieldAlert,
  WalletCards,
} from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/transactions", label: "Transactions", icon: WalletCards },
  { href: "/filings", label: "Filings", icon: FileSpreadsheet },
  { href: "/jurisdictions", label: "Jurisdictions", icon: Globe2 },
  { href: "/exemptions", label: "Exemptions", icon: ReceiptText },
  { href: "/compliance", label: "Compliance", icon: ShieldAlert },
  { href: "/reports", label: "Reports", icon: FolderKanban },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 flex-col rounded-[32px] bg-[linear-gradient(180deg,#102542_0%,#18355f_100%)] p-5 text-white lg:flex">
      <div className="rounded-3xl bg-white/8 p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">
          TaxFlow Pro
        </p>
        <h2 className="mt-2 text-2xl font-semibold">Operations cockpit</h2>
        <p className="mt-3 text-sm leading-7 text-white/70">
          Compliance, tax calculations, and filing readiness for Acme Commerce Inc.
        </p>
      </div>

      <nav className="mt-6 space-y-2">
        {items.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              aria-current={active ? "page" : undefined}
              key={href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-white text-slate-900 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.18)]"
                  : "text-white/78 hover:bg-white/8 hover:text-white",
              )}
              href={href}
            >
              <Icon className={cn("h-4 w-4", active ? "text-slate-900" : "text-current")} />
              <span className={cn(active ? "text-slate-900" : "text-current")}>{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
