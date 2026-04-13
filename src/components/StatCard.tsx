import type { RescueStat } from "@/lib/types";

export function StatCard({ stat }: Readonly<{ stat: RescueStat }>) {
  return (
    <div className="min-w-0 border-0 bg-transparent p-4 sm:p-5">
      <p className="text-[11px] font-medium uppercase tracking-wide u-muted">{stat.label}</p>
      <p className="mt-2 text-2xl font-light tabular-nums u-text">{stat.value}</p>
      <p className="mt-1 text-[12px] u-muted">{stat.hint}</p>
    </div>
  );
}
