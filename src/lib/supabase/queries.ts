import { createClient } from "@/lib/supabase/server";
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from "@/lib/types/database.types";

export type Filters = {
  status?: ApplicationStatus;
  q?: string;
};

export async function getApplications(filters: Filters = {}): Promise<Application[]> {
  const supabase = await createClient();
  let query = supabase
    .from("applications")
    .select("*")
    .order("applied_at", { ascending: false });

  if (filters.status) query = query.eq("status", filters.status);
  if (filters.q) query = query.or(`company.ilike.%${filters.q}%,role.ilike.%${filters.q}%`);

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getApplicationById(id: string): Promise<Application | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export type Stats = {
  counts: Record<ApplicationStatus, number>;
  total: number;
  responseRate: number | null;
};

export async function getApplicationStats(filters: Pick<Filters, "q"> = {}): Promise<Stats> {
  const supabase = await createClient();
  let query = supabase.from("applications").select("status");
  if (filters.q) query = query.or(`company.ilike.%${filters.q}%,role.ilike.%${filters.q}%`);

  const { data, error } = await query;
  if (error) throw error;

  const counts = Object.fromEntries(
    APPLICATION_STATUSES.map((s) => [s, 0]),
  ) as Record<ApplicationStatus, number>;

  for (const row of data ?? []) counts[row.status as ApplicationStatus]++;

  const total = (data ?? []).length;
  const responded = counts.screening + counts.interview + counts.offer + counts.rejected;
  const responseRate = total === 0 ? null : responded / total;

  return { counts, total, responseRate };
}
