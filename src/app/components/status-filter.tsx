"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
} from "@/lib/types/database.types";
import { statusLabel } from "./status-badge";

export function StatusFilter({ current }: { current?: ApplicationStatus }) {
  const router = useRouter();
  const params = useSearchParams();

  function select(status?: ApplicationStatus) {
    const next = new URLSearchParams(params);
    if (status) next.set("status", status);
    else next.delete("status");
    router.replace(`/?${next.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-1">
      <FilterButton active={!current} onClick={() => select(undefined)}>
        All
      </FilterButton>
      {APPLICATION_STATUSES.map((s) => (
        <FilterButton key={s} active={current === s} onClick={() => select(s)}>
          {statusLabel(s)}
        </FilterButton>
      ))}
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
        active
          ? "border-neutral-900 bg-neutral-900 text-white"
          : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
      }`}
    >
      {children}
    </button>
  );
}
