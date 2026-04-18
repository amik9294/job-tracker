import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplicationForm } from "@/app/components/application-form";
import { updateApplication } from "@/app/actions/update-application";
import { getApplicationById } from "@/lib/supabase/queries";

export default async function EditApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const application = await getApplicationById(id);
  if (!application) notFound();

  const action = updateApplication.bind(null, id);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 space-y-6">
      <Link href="/" className="text-sm text-neutral-600 hover:text-neutral-900">
        ← Back to dashboard
      </Link>
      <h1 className="text-2xl font-semibold">Edit application</h1>
      <ApplicationForm action={action} initial={application} submitLabel="Save changes" />
    </main>
  );
}
