export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="app-shell">
      <div className="page-frame grid min-h-screen gap-8 px-4 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <section className="rounded-[36px] bg-[linear-gradient(180deg,#102542_0%,#18355f_100%)] p-8 text-white shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white/60">
            TaxFlow Pro
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.05em]">
            Modern tax operations without spreadsheet sprawl.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/72">
            Bring transactions, jurisdictions, exemption certificates, filings, and
            compliance alerts into one polished workflow built for rapid local iteration.
          </p>
        </section>
        <section className="flex justify-center">{children}</section>
      </div>
    </main>
  );
}
