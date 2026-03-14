"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { submitFilingAction } from "@/actions/filings";
import { Button } from "@/components/ui/button";

export function SubmitFilingDialog({ id }: { id: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      loading={isPending}
      onClick={() => {
        if (!window.confirm("Submit this filing now?")) return;
        startTransition(async () => {
          const result = await submitFilingAction(id);
          if (result.error) {
            toast.error(result.error._form?.[0] ?? "Submission failed.");
            return;
          }
          toast.success(result.message ?? "Submitted.");
          router.refresh();
        });
      }}
    >
      Submit filing
    </Button>
  );
}
