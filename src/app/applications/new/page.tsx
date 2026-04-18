import Link from "next/link";
import { ApplicationForm } from "@/app/components/application-form";
import { createApplication } from "@/app/actions/create-application";

export default function NewApplicationPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 space-y-6">
      <Link href="/" className="text-sm text-neutral-600 hover:text-neutral-900">
        ← Back to dashboard
      </Link>
      <h1 className="text-2xl font-semibold">New application</h1>
      <ApplicationForm action={createApplication} submitLabel="Create application" />
    </main>
  );
}
