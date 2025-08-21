import { useState } from "react";
import { EmailClientShare } from "@shared/campaign-report-types";
import { Button } from "@/components/ui/button";

export default function TopEmailClientsTable({ rows }: { rows: EmailClientShare[] }) {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(rows.length / itemsPerPage);
  const currentItems = rows.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  return (
    <div className="mt-3">
      <div className="space-y-2 text-sm">
        <div className="flex text-slate-500 text-xs">
          <span className="flex-1">Email client</span>
          <span>Subscribers</span>
        </div>
        {currentItems.map((r, i) => (
          <div key={i} className="flex items-center">
            <span className="flex-1 text-slate-700">{r.client}</span>
            <span className="font-medium">{r.sharePct}%</span>
          </div>
        ))}
        <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {currentPage * itemsPerPage + 1} to {Math.min((currentPage + 1) * itemsPerPage, rows.length)} of {rows.length} results</span>
          {totalPages > 1 && (
            <div className="flex gap-1">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className="h-6 px-2 text-xs"
              >
                Previous
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                className="h-6 px-2 text-xs"
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}