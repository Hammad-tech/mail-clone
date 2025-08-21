import { useState } from "react";
import { EmailClientShare } from "@shared/campaign-report-types";
import { Button } from "@/components/ui/button";

export default function TopEmailClientsTable({ rows }: { rows: EmailClientShare[] }) {
  const safeRows = rows || [];
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(safeRows.length / itemsPerPage);
  const currentItems = safeRows.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  return (
    <div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-2 text-slate-500 font-normal text-xs">Email client</th>
            <th className="text-right py-2 text-slate-500 font-normal text-xs">Subscribers</th>
          </tr>
        </thead>
        <tbody>
          {/* Display current page items */}
          {currentItems.map((row, i) => (
            <tr key={i} className={`${i % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
              <td className="py-2 px-2 text-slate-700">{row.client}</td>
              <td className="py-2 px-2 text-right font-medium">{row.sharePct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Pagination footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-3 border-t text-xs text-slate-500 mt-4">
          <span>Showing {currentPage * itemsPerPage + 1} to {Math.min((currentPage + 1) * itemsPerPage, safeRows.length)} of {safeRows.length} results</span>
          <div className="flex gap-1">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="h-6 px-2 text-xs"
            >
              Previous
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage === totalPages - 1}
              className="h-6 px-2 text-xs"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}