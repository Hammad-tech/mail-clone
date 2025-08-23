import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { useState } from "react";

interface LinkActivityData {
  campaignId: string;
  linkUrl: string;
  linkLabel: string;
  totalClicks: number;
  uniqueClicks: number;
  emailClicks: Array<{
    email: string;
    clicks: number;
    lastClickedAt: string;
  }>;
}

export default function LinkActivityPage() {
  const [match, params] = useRoute("/campaign-report/:campaignId/link-activity");
  const linkUrl = new URLSearchParams(window.location.search).get('url');
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 30;
  
  const { data: linkActivity, isLoading, error } = useQuery<LinkActivityData>({
    queryKey: ['/api/campaigns', params?.campaignId, 'link-activity', linkUrl],
    queryFn: async () => {
      if (!params?.campaignId || !linkUrl) throw new Error('Missing parameters');
      const response = await fetch(`/api/campaigns/${params.campaignId}/link-activity?url=${encodeURIComponent(linkUrl)}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch link activity: ${response.status}`);
      }
      return response.json();
    },
    enabled: !!params?.campaignId && !!linkUrl
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="text-center py-8">Loading...</div>
      </div>
    );
  }

  if (error || !linkActivity) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="text-center py-8 text-red-600">Error loading link activity</div>
      </div>
    );
  }

  const totalPages = Math.ceil((linkActivity?.emailClicks.length || 0) / itemsPerPage);
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentEmails = linkActivity?.emailClicks.slice(startIndex, endIndex) || [];

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-50">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        {/* Top header - exact MailerLite style */}
        <Header />

        {/* Breadcrumb and campaign header */}
        <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
          <Link href="/campaigns" className="hover:text-blue-600">Campaigns</Link>
          <span>›</span>
          <span>Report</span>
        </div>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Home Renovation</h1>
            <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
              <span>📅</span>
              <span>Sent on 2025-04-03 19:14:05</span>
            </div>
          </div>
          <Button variant="outline" className="flex items-center gap-1">
            Actions
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>

        {/* Tab navigation */}
        <div className="flex gap-6 border-b mb-6">
          <Link href={`/campaign-report/${params?.campaignId}`} className="pb-2 text-slate-600 hover:text-blue-600">
            Overview
          </Link>
          <span className="pb-2 text-slate-600">View email</span>
          <span className="pb-2 text-slate-600">Subscriber activity</span>
          <span className="pb-2 text-blue-600 border-b-2 border-blue-600 font-medium">Link activity</span>
          <span className="pb-2 text-slate-600">Location data</span>
        </div>

        {/* Warning message */}
        <div className="bg-orange-50 border-l-4 border-orange-400 p-4 mb-6">
          <div className="flex items-center">
            <span className="text-orange-600 mr-2">⚠️</span>
            <span className="text-sm text-orange-800">
              Clicked on: {linkUrl || linkActivity.linkUrl}
            </span>
          </div>
        </div>

        {/* Actions dropdown */}
        <div className="mb-6">
          <Button variant="outline" className="flex items-center gap-1">
            Actions
            <ChevronDown className="w-4 h-4" />
          </Button>
        </div>

        {/* Email table */}
        <div className="bg-white rounded border">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-4 w-8">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="text-left py-3 px-4 font-medium text-slate-700">Email</th>
                <th className="text-right py-3 px-4 font-medium text-green-600">Clicks</th>
              </tr>
            </thead>
            <tbody>
              {currentEmails.map((emailClick, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <input type="checkbox" className="rounded" />
                  </td>
                  <td className="py-3 px-4 text-green-600">{emailClick.email}</td>
                  <td className="py-3 px-4 text-right">{emailClick.clicks}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t text-sm text-slate-500">
            <span>Showing {startIndex + 1} to {Math.min(endIndex, linkActivity.emailClicks.length)} of {linkActivity.emailClicks.length} results</span>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                disabled={currentPage === 0}
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              >
                Previous
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                disabled={currentPage >= totalPages - 1}
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}