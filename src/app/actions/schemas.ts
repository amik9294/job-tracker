import { z } from "zod";
import { APPLICATION_STATUSES } from "@/lib/types/database.types";

const stackString = z
  .string()
  .optional()
  .transform((raw) => {
    if (!raw) return [] as string[];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const piece of raw.split(",")) {
      const t = piece.trim();
      if (!t) continue;
      const key = t.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(t);
    }
    return out;
  })
  .pipe(z.array(z.string().max(50)).max(20));

export const applicationSchema = z.object({
  company: z.string().trim().min(1, "Company is required"),
  role: z.string().trim().min(1, "Role is required"),
  link: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined))
    .pipe(z.string().url("Enter a valid URL").optional()),
  stack: stackString,
  salary_estimated: z
    .string()
    .optional()
    .transform((v) => (v && v.trim() ? Number(v) : undefined))
    .pipe(
      z
        .number()
        .int("Enter a whole number")
        .positive("Must be positive")
        .max(10_000_000, "Too large")
        .optional(),
    ),
  status: z.enum(APPLICATION_STATUSES as [string, ...string[]]).default("applied"),
  applied_at: z
    .string()
    .optional()
    .transform((v) => (v ? new Date(v).toISOString() : new Date().toISOString())),
  notes: z
    .string()
    .max(10_000, "Notes are too long")
    .optional()
    .transform((v) => (v ? v : undefined)),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export const updateStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(APPLICATION_STATUSES as [string, ...string[]]),
});

export const filtersSchema = z.object({
  status: z.enum(APPLICATION_STATUSES as [string, ...string[]]).optional(),
  q: z.string().trim().max(100).optional(),
});
