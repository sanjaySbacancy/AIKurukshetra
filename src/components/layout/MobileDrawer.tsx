"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/transactions", label: "Transactions" },
  { href: "/filings", label: "Filings" },
  { href: "/jurisdictions", label: "Jurisdictions" },
  { href: "/exemptions", label: "Exemptions" },
  { href: "/compliance", label: "Compliance" },
  { href: "/reports", label: "Reports" },
];

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <Button
        leftIcon={open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        onClick={() => setOpen((value) => !value)}
        variant="secondary"
      >
        Menu
      </Button>
      {open ? (
        <div className="mt-3 rounded-[28px] bg-[linear-gradient(180deg,#102542_0%,#18355f_100%)] p-4 text-white">
          <nav className="space-y-2">
            {items.map((item) => (
              <Link
                key={item.href}
                className={cn(
                  "block rounded-2xl px-4 py-3 text-sm font-medium transition",
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                    ? "bg-white text-[var(--color-panel)]"
                    : "hover:bg-white/10",
                )}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
