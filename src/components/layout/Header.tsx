import { Bell, UserCircle2 } from "lucide-react";

import { logoutAction } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import type { Database } from "@/types/database";

type Profile = Database["public"]["Tables"]["profiles"]["Row"] | null;

export function Header({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col gap-4 rounded-[28px] border border-white/50 bg-white/72 px-5 py-4 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-700)]">
          Tax operations
        </p>
        <h1 className="text-2xl font-semibold text-[var(--color-ink-900)]">
          Good morning, {profile?.full_name ?? "Operator"}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <Button leftIcon={<Bell className="h-4 w-4" />} variant="secondary">
          Alerts
        </Button>
        <div className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-2">
          <p className="text-sm font-semibold text-[var(--color-ink-900)]">
            {profile?.full_name ?? "User"}
          </p>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-500)]">
            <UserCircle2 className="mr-1 inline h-3 w-3" />
            {profile?.role ?? "admin"}
          </p>
        </div>
        <form action={logoutAction}>
          <SubmitButton variant="ghost">Sign out</SubmitButton>
        </form>
      </div>
    </header>
  );
}
