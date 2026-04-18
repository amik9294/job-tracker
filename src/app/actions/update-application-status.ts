"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { updateStatusSchema } from "./schemas";

export async function updateApplicationStatus(id: string, status: string) {
  const parsed = updateStatusSchema.safeParse({ id, status });
  if (!parsed.success) {
    throw new Error("Invalid status");
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("applications")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);

  if (error) throw error;
  revalidatePath("/");
}
