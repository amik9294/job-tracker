"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from "@/lib/types/database.types";
import { statusLabel } from "./status-badge";
import type { ActionState } from "@/app/actions/create-application";

type Action = (state: ActionState, formData: FormData) => Promise<ActionState>;

export function ApplicationForm({
  action,
  initial,
  submitLabel = "Save",
}: {
  action: Action;
  initial?: Application;
  submitLabel?: string;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    action,
    null,
  );

  const err = (field: string) => state?.errors?.[field]?.[0];

  return (
    <form action={formAction} className="space-y-4">
      <Field label="Company" error={err("company")}>
        <input
          name="company"
          defaultValue={initial?.company}
          required
          className={inputClass}
        />
      </Field>

      <Field label="Role" error={err("role")}>
        <input name="role" defaultValue={initial?.role} required className={inputClass} />
      </Field>

      <Field label="Link" error={err("link")} hint="URL to the job posting">
        <input
          name="link"
          type="url"
          defaultValue={initial?.link ?? ""}
          className={inputClass}
        />
      </Field>

      <Field label="Stack" error={err("stack")} hint="Comma-separated (e.g., React, Node, Postgres)">
        <input
          name="stack"
          defaultValue={initial?.stack?.join(", ") ?? ""}
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Salary (estimated)" error={err("salary_estimated")}>
          <input
            name="salary_estimated"
            type="number"
            min={0}
            defaultValue={initial?.salary_estimated ?? ""}
            className={inputClass}
          />
        </Field>

        <Field label="Applied at" error={err("applied_at")}>
          <input
            name="applied_at"
            type="date"
            defaultValue={
              initial?.applied_at
                ? new Date(initial.applied_at).toISOString().slice(0, 10)
                : new Date().toISOString().slice(0, 10)
            }
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Status" error={err("status")}>
        <select
          name="status"
          defaultValue={(initial?.status as ApplicationStatus) ?? "applied"}
          className={inputClass}
        >
          {APPLICATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {statusLabel(s)}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Notes" error={err("notes")}>
        <textarea
          name="notes"
          defaultValue={initial?.notes ?? ""}
          rows={5}
          className={inputClass}
        />
      </Field>

      {state?.message && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.message}
        </p>
      )}

      <div className="flex items-center justify-end gap-3 pt-2">
        <Link href="/" className="text-sm text-neutral-600 hover:text-neutral-900">
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-200";

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-neutral-700">{label}</span>
      {hint && <span className="ml-2 text-xs text-neutral-500">{hint}</span>}
      <div className="mt-1">{children}</div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </label>
  );
}
