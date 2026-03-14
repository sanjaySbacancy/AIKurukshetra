"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { deleteExemptionAction } from "@/actions/exemptions";
import { Button } from "@/components/ui/button";

export function DeleteExemptionDialog({ id }: { id: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      loading={isPending}
      onClick={() => {
        if (!window.confirm("Delete this exemption certificate?")) return;
        startTransition(async () => {
          const result = await deleteExemptionAction(id);
          if (result.error) {
            toast.error(result.error._form?.[0] ?? "Delete failed.");
            return;
          }
          toast.success(result.message ?? "Deleted.");
          router.refresh();
        });
      }}
      variant="danger"
    >
      Delete
    </Button>
  );
}
