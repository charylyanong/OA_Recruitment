import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentVa } from "@/lib/auth";
import AppShell from "@/components/AppShell";
import AngelIdCard from "@/components/AngelIdCard";
import AnnouncementList from "@/components/AnnouncementList";
import { ANNOUNCEMENTS } from "@/lib/data/announcements";
import { RESOURCE_CATEGORIES, RESOURCES } from "@/lib/data/resources";

export default async function DashboardPage() {
  const va = await getCurrentVa();
  if (!va) redirect("/login");

  const quickCategories = RESOURCE_CATEGORIES.slice(0, 4);

  return (
    <AppShell va={va}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, {va.name.split(" ")[0]}</h1>
          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s your Angel ID and everything you need as an Active VA.
          </p>
        </div>

        <AngelIdCard va={va} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">Jump to resources</h2>
                <Link href="/resources" className="text-xs font-medium text-brand-600 hover:text-brand-700">
                  View all ({RESOURCES.length}) →
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {quickCategories.map((category) => {
                  const count = RESOURCES.filter((r) => r.category === category).length;
                  return (
                    <Link
                      key={category}
                      href={`/resources?category=${encodeURIComponent(category)}`}
                      className="rounded-xl border border-slate-200 p-4 transition-colors hover:border-brand-300 hover:bg-brand-50/40"
                    >
                      <p className="text-sm font-semibold text-slate-900">{category}</p>
                      <p className="mt-1 text-xs text-slate-500">{count} resources</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <AnnouncementList items={ANNOUNCEMENTS} />
        </div>
      </div>
    </AppShell>
  );
}
