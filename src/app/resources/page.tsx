import { redirect } from "next/navigation";
import { getCurrentVa } from "@/lib/auth";
import AppShell from "@/components/AppShell";
import ResourceLibrary from "@/components/ResourceLibrary";
import { RESOURCE_CATEGORIES, RESOURCES } from "@/lib/data/resources";

export const metadata = {
  title: "Resources — OA VA Hub",
};

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const va = await getCurrentVa();
  if (!va) redirect("/login");

  return (
    <AppShell va={va}>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Resource Library</h1>
          <p className="mt-1 text-sm text-slate-500">
            Policies, training, tools, payroll, templates, and support — all in one place.
          </p>
        </div>
        <ResourceLibrary
          resources={RESOURCES}
          categories={RESOURCE_CATEGORIES}
          initialCategory={searchParams.category}
        />
      </div>
    </AppShell>
  );
}
