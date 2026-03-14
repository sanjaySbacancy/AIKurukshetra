import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";

import "./globals.css";

export const metadata: Metadata = {
  title: "TaxFlow Pro",
  description: "Intelligent tax automation for filings, compliance, and transaction ops.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <NextTopLoader color="#0f62fe" showSpinner={false} />
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
