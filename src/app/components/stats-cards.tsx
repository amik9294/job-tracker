import type { Stats } from "@/lib/supabase/queries";
import { APPLICATION_STATUSES } from "@/lib/types/database.types";
import { statusLabel } from "./status-badge";

export function StatsCards({ stats }: { stats: Stats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {APPLICATION_STATUSES.map((s) => (
        <Card key={s} label={statusLabel(s)} value={stats.counts[s].toString()} />
      ))}
      <Card
        label="Response rate"
        value={
          stats.responseRate === null ? "—" : `${Math.round(stats.responseRate * 100)}%`
        }
        highlight
      />
    </div>
  );
}

function Card({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border p-3 ${
        highlight
          ? "border-blue-200 bg-blue-50"
          : "border-neutral-200 bg-white"
      }`}
    >
      <div className="text-xs uppercase tracking-wide text-neutral-500">{label}</div>
      <div className="mt-1 text-xl font-semibold">{value}</div>
    </div>
  );
}
