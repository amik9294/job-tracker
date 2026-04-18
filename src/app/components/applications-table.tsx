import Link from "next/link";
import type { Application } from "@/lib/types/database.types";
import { StatusSelect } from "./status-select";
import { DeleteButton } from "./delete-button";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString();
}

export function ApplicationsTable({ applications }: { applications: Application[] }) {
  if (applications.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-12 text-center">
        <p className="text-neutral-600">No applications match these filters.</p>
        <Link
          href="/applications/new"
          className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          Add your first application →
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-neutral-50 text-left text-xs uppercase tracking-wide text-neutral-500">
          <tr>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Applied</th>
            <th className="px-4 py-3">Salary</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {applications.map((app) => (
            <tr key={app.id} className="hover:bg-neutral-50">
              <td className="px-4 py-3 font-medium">{app.company}</td>
              <td className="px-4 py-3">
                {app.link ? (
                  <a
                    href={app.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {app.role}
                  </a>
                ) : (
                  app.role
                )}
              </td>
              <td className="px-4 py-3">
                <StatusSelect id={app.id} status={app.status} />
              </td>
              <td className="px-4 py-3 text-neutral-600">{formatDate(app.applied_at)}</td>
              <td className="px-4 py-3 text-neutral-600">
                {app.salary_estimated ? app.salary_estimated.toLocaleString() : "—"}
              </td>
              <td className="px-4 py-3 text-right space-x-3">
                <Link
                  href={`/applications/${app.id}/edit`}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Edit
                </Link>
                <DeleteButton id={app.id} label={`${app.company} — ${app.role}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
