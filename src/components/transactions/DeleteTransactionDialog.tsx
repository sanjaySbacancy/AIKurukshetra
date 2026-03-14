"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { deleteTransactionAction } from "@/actions/transactions";
import { Button } from "@/components/ui/button";

export function DeleteTransactionDialog({ id }: { id: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      loading={isPending}
      onClick={() => {
        if (!window.confirm("Delete this transaction?")) return;
        startTransition(async () => {
          const result = await deleteTransactionAction(id);
          if (result.error) {
            toast.error(result.error._form?.[0] ?? "Delete failed.");
            return;
          }

          toast.success(result.message ?? "Transaction deleted.");
          router.push("/transactions");
          router.refresh();
        });
      }}
      variant="danger"
    >
      Delete
    </Button>
  );
}
