import { redirect } from "next/navigation";
import { getCurrentVa } from "@/lib/auth";
import AppShell from "@/components/AppShell";
import AngelIdCard from "@/components/AngelIdCard";

export const metadata = {
  title: "Profile — OA VA Hub",
};

const FIELDS: { label: string; key: keyof NonNullable<Awaited<ReturnType<typeof getCurrentVa>>> }[] = [
  { label: "Full Name", key: "name" },
  { label: "Angel ID", key: "angelId" },
  { label: "Username", key: "username" },
  { label: "Email", key: "email" },
  { label: "Role", key: "role" },
  { label: "Team", key: "team" },
  { label: "Client", key: "client" },
  { label: "Location", key: "location" },
  { label: "Start Date", key: "startDate" },
  { label: "Status", key: "status" },
];

export default async function ProfilePage() {
  const va = await getCurrentVa();
  if (!va) redirect("/login");

  return (
    <AppShell va={va}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
          <p className="mt-1 text-sm text-slate-500">
            Your Angel ID and account details on file with Outsourcing Angel.
          </p>
        </div>

        <AngelIdCard va={va} />

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Account Details</h2>
          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FIELDS.map(({ label, key }) => (
              <div key={key}>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  {label}
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-slate-900">
                  {key === "startDate"
                    ? new Date(va[key]).toLocaleDateString("en-AU", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : String(va[key])}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-slate-400">
            Need to update your details? Contact your Client Success Lead or the HR &amp; People
            team via Support &amp; Contacts.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
