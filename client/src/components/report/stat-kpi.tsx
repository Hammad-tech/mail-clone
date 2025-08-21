import { ReactNode } from "react";

export function StatKPI({
  title, value, right
}: { title: string; value: ReactNode; right?: ReactNode }) {
  return (
    <div className="p-6">
      <div className="text-slate-500 text-sm">{title}</div>
      <div className="mt-1 text-4xl font-semibold tracking-tight">{value}</div>
      {right && <div className="mt-4">{right}</div>}
    </div>
  );
}

export function Bar({ pct, colorClass = "bg-emerald-600" }: { pct: number; colorClass?: string }) {
  return (
    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
      <div className={`h-full ${colorClass}`} style={{ width: `${pct}%` }} />
    </div>
  );
}