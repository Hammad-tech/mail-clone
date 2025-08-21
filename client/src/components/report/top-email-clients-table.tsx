import { EmailClientShare } from "@shared/campaign-report-types";

export default function TopEmailClientsTable({ rows }: { rows: EmailClientShare[] }) {
  return (
    <div className="mt-3">
      <div className="space-y-2 text-sm">
        <div className="flex text-slate-500 text-xs">
          <span className="flex-1">Email client</span>
          <span>Subscribers</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="flex items-center">
            <span className="flex-1 text-slate-700">{r.client}</span>
            <span className="font-medium">{r.sharePct}%</span>
          </div>
        ))}
        <div className="pt-2 text-xs text-slate-500">
          Showing 1 to 10 of 19 results
        </div>
      </div>
    </div>
  );
}