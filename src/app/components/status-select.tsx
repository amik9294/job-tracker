"use client";

import { useTransition } from "react";
import { updateApplicationStatus } from "@/app/actions/update-application-status";
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
} from "@/lib/types/database.types";
import { statusClass, statusLabel } from "./status-badge";

export function StatusSelect({
  id,
  status,
}: {
  id: string;
  status: ApplicationStatus;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <select
      defaultValue={status}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value as ApplicationStatus;
        startTransition(async () => {
          await updateApplicationStatus(id, next);
        });
      }}
      className={`rounded-full px-2 py-0.5 text-xs font-medium border-0 focus:ring-2 focus:ring-offset-1 focus:ring-neutral-400 ${statusClass(status)}`}
    >
      {APPLICATION_STATUSES.map((s) => (
        <option key={s} value={s}>
          {statusLabel(s)}
        </option>
      ))}
    </select>
  );
}
