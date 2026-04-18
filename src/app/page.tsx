import Link from "next/link";
import { getApplications, getApplicationStats } from "@/lib/supabase/queries";
import { filtersSchema } from "@/app/actions/schemas";
import { ApplicationsTable } from "./components/applications-table";
import { StatsCards } from "./components/stats-cards";
import { StatusFilter } from "./components/status-filter";
import { SearchInput } from "./components/search-input";
import type { ApplicationStatus } from "@/lib/types/database.types";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const parsed = filtersSchema.safeParse({
    status: typeof raw.status === "string" ? raw.status : undefined,
    q: typeof raw.q === "string" ? raw.q : undefined,
  });
  const filters = parsed.success ? parsed.data : {};
  const status = filters.status as ApplicationStatus | undefined;

  const [applications, stats] = await Promise.all([
    getApplications({ status, q: filters.q }),
    getApplicationStats({ q: filters.q }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Job Tracker</h1>
          <p className="text-sm text-neutral-500">
            Track applications, statuses, and response rates.
          </p>
        </div>
        <Link
          href="/applications/new"
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
        >
          New application
        </Link>
      </header>

      <StatsCards stats={stats} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput initial={filters.q} />
        <StatusFilter current={status} />
      </div>

      <ApplicationsTable applications={applications} />
    </main>
  );
}
