import type { Announcement } from "@/types";

export default function AnnouncementList({ items }: { items: Announcement[] }) {
  const sorted = [...items].sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-900">Announcements</h2>
      <ul className="mt-4 space-y-4">
        {sorted.map((item) => (
          <li key={item.id} className="border-l-2 border-brand-500 pl-3">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-slate-900">{item.title}</p>
              {item.pinned && (
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                  Pinned
                </span>
              )}
            </div>
            <p className="mt-0.5 text-sm text-slate-600">{item.body}</p>
            <p className="mt-1 text-xs text-slate-400">
              {new Date(item.date).toLocaleDateString("en-AU", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
