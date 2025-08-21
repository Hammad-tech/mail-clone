import { SubscriberRow } from "@shared/campaign-report-types";

export default function SubscriberTable({ rows }: { rows: SubscriberRow[] }) {
  const safeRows = rows || [];
  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-right">Opens</th>
            <th className="px-4 py-2 text-right">Clicks</th>
          </tr>
        </thead>
        <tbody>
          {safeRows.map((r, i) => (
            <tr key={i} className="border-t">
              <td className="px-4 py-2 text-emerald-700">{r.email}</td>
              <td className="px-4 py-2 text-right">{r.opens}</td>
              <td className="px-4 py-2 text-right">{r.clicks}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="p-2 text-xs text-slate-500">Showing {safeRows.length} of 19123 results</div>
    </div>
  );
}