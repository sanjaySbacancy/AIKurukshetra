"use client";

import { Download } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function ExportButton({ content }: { content: string }) {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Button
      leftIcon={<Download className="h-4 w-4" />}
      loading={isLoading}
      onClick={async () => {
        setIsLoading(true);
        try {
          const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
          const url = URL.createObjectURL(blob);
          const anchor = document.createElement("a");
          anchor.href = url;
          anchor.download = "taxflow-report.csv";
          anchor.click();
          URL.revokeObjectURL(url);
        } finally {
          setIsLoading(false);
        }
      }}
      variant="secondary"
    >
      Export CSV
    </Button>
  );
}
