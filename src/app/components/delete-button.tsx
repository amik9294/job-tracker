"use client";

import { useTransition } from "react";
import { deleteApplication } from "@/app/actions/delete-application";

export function DeleteButton({ id, label }: { id: string; label: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!confirm(`Delete application for "${label}"? This cannot be undone.`)) return;
        startTransition(async () => {
          await deleteApplication(id);
        });
      }}
      className="text-xs text-red-600 hover:text-red-800 disabled:opacity-50"
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}
