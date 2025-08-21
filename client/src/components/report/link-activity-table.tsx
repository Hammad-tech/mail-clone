import { ChevronRight } from "lucide-react";
import { LinkRow } from "@shared/campaign-report-types";

export default function LinkActivityTable({ rows }: { rows: LinkRow[] }) {
  const safeRows = rows || [];
  const handleUniqueClicksClick = (linkUrl: string) => {
    // Navigate to link details page
    const campaignId = window.location.pathname.split('/')[2];
    const encodedUrl = encodeURIComponent(linkUrl);
    window.location.href = `/campaign-report/${campaignId}/link-activity?url=${encodedUrl}`;
  };

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-gray-200">
          <th className="text-left py-2 text-slate-500 font-normal text-xs">Top links</th>
          <th className="text-right py-2 text-slate-500 font-normal text-xs">Unique clicks</th>
          <th className="text-right py-2 text-slate-500 font-normal text-xs">Total clicks</th>
        </tr>
      </thead>
      <tbody>
        {safeRows.map((row, i) => (
          <tr key={i} className={`${i % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
            <td className="py-2 px-2 text-green-600 hover:text-green-800 cursor-pointer">
              {row.label}
            </td>
            <td className="py-2 px-2 text-right">
              <div 
                className="flex items-center justify-end gap-1 cursor-pointer hover:text-blue-600"
                onClick={() => handleUniqueClicksClick(row.url)}
              >
                <span className="font-medium">{row.uniqueClicks}</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </td>
            <td className="py-2 px-2 text-right font-medium">{row.totalClicks}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}