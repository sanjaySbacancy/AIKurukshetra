import { redirect } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { Sidebar } from "@/components/layout/Sidebar";
import { getProfile, getSessionUser } from "@/lib/queries";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  const profile = await getProfile();

  return (
    <main className="app-shell">
      <div className="page-frame px-4 py-6">
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <p className="text-lg font-semibold text-[var(--color-ink-900)]">TaxFlow Pro</p>
          <MobileDrawer />
        </div>
        <div className="grid gap-4 lg:grid-cols-[288px_1fr]">
          <Sidebar />
          <div className="space-y-4">
            <Header profile={profile} />
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
