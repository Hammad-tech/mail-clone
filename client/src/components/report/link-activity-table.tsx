import { LinkRow } from "@shared/campaign-report-types";

export default function LinkActivityTable({ rows }: { rows: LinkRow[] }) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="text-left px-4 py-2 w-[60%]">Link</th>
            <th className="text-right px-4 py-2">Unique clicks</th>
            <th className="text-right px-4 py-2">Total clicks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t">
              <td className="px-4 py-2 text-emerald-700">{r.label}</td>
              <td className="px-4 py-2 text-right">{r.uniqueClicks}</td>
              <td className="px-4 py-2 text-right">{r.totalClicks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}