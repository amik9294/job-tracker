import type { ApplicationStatus } from "@/lib/types/database.types";

const STYLES: Record<ApplicationStatus, string> = {
  applied: "bg-neutral-200 text-neutral-800",
  screening: "bg-blue-100 text-blue-800",
  interview: "bg-amber-100 text-amber-800",
  offer: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
  withdrawn: "bg-neutral-100 text-neutral-500",
};

const LABELS: Record<ApplicationStatus, string> = {
  applied: "Applied",
  screening: "Screening",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

export function statusLabel(status: ApplicationStatus) {
  return LABELS[status];
}

export function statusClass(status: ApplicationStatus) {
  return STYLES[status];
}

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${STYLES[status]}`}
    >
      {LABELS[status]}
    </span>
  );
}
