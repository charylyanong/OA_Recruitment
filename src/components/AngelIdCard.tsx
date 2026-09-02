import type { PublicVaProfile } from "@/types";

const STATUS_LABEL: Record<PublicVaProfile["status"], string> = {
  active: "Active",
  "on-leave": "On Leave",
  inactive: "Inactive",
};

const STATUS_STYLE: Record<PublicVaProfile["status"], string> = {
  active: "bg-emerald-400/20 text-emerald-50 ring-1 ring-emerald-300/40",
  "on-leave": "bg-amber-400/20 text-amber-50 ring-1 ring-amber-300/40",
  inactive: "bg-slate-400/20 text-slate-50 ring-1 ring-slate-300/40",
};

export default function AngelIdCard({ va }: { va: PublicVaProfile }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand-600 to-slate-900 p-6 text-white shadow-lg">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-white/5" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
            Outsourcing Angel
          </p>
          <p className="mt-0.5 text-lg font-bold">Virtual Assistant ID</p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[va.status]}`}
        >
          {STATUS_LABEL[va.status]}
        </span>
      </div>

      <div className="relative mt-6 flex items-center gap-4">
        <span
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white ring-2 ring-white/30"
          style={{ backgroundColor: va.avatarColor }}
        >
          {va.name
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")}
        </span>
        <div>
          <p className="text-xl font-semibold leading-tight">{va.name}</p>
          <p className="text-sm text-white/80">{va.role}</p>
        </div>
      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4 sm:grid-cols-4">
        <div>
          <p className="text-[11px] uppercase tracking-wide text-white/60">Angel ID</p>
          <p className="font-mono text-base font-semibold">{va.angelId}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-white/60">Team</p>
          <p className="text-sm font-medium">{va.team}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-white/60">Client</p>
          <p className="text-sm font-medium">{va.client}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-white/60">Start Date</p>
          <p className="text-sm font-medium">
            {new Date(va.startDate).toLocaleDateString("en-AU", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
