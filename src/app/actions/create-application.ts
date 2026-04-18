"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { applicationSchema } from "./schemas";

export type ActionState = {
  ok: boolean;
  errors?: Record<string, string[]>;
  message?: string;
} | null;

export async function createApplication(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const raw = Object.fromEntries(formData);
  const parsed = applicationSchema.safeParse(raw);

  if (!parsed.success) {
    return { ok: false, errors: parsed.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("applications").insert(parsed.data);

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/");
  redirect("/");
}
