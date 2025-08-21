import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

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
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-8">Loading link activity...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-8">
            <div className="text-red-600">Error loading link activity</div>
            <div className="text-sm text-gray-500 mt-2">{error.message}</div>
            <div className="text-sm text-gray-500 mt-1">Campaign: {params?.campaignId}</div>
            <div className="text-sm text-gray-500">URL: {linkUrl}</div>
          </div>
        </div>
      </div>
    );
  }

  if (!linkActivity) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-8">Link activity not found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href={`/campaign-report/${params?.campaignId}`}>
            <Button variant="ghost" size="sm" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to campaign
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-semibold">Link Activity Details</h1>
            <p className="text-slate-600">{linkActivity.linkLabel}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-semibold">{linkActivity.totalClicks}</div>
            <div className="text-slate-500 text-sm">Total clicks</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-semibold">{linkActivity.uniqueClicks}</div>
            <div className="text-slate-500 text-sm">Unique clicks</div>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-semibold">{linkActivity.emailClicks.length}</div>
            <div className="text-slate-500 text-sm">Total emails</div>
          </div>
        </div>

        {/* Email clicks table */}
        <div className="bg-white rounded-lg border">
          <div className="p-4 border-b">
            <h3 className="font-medium">Email Clicks</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left py-3 px-4 font-medium text-slate-700">Email</th>
                  <th className="text-right py-3 px-4 font-medium text-slate-700">Clicks</th>
                  <th className="text-right py-3 px-4 font-medium text-slate-700">Last clicked</th>
                </tr>
              </thead>
              <tbody>
                {linkActivity.emailClicks.map((emailClick, i) => (
                  <tr key={i} className={`${i % 2 === 1 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50`}>
                    <td className="py-3 px-4 text-green-600">{emailClick.email}</td>
                    <td className="py-3 px-4 text-right font-medium">{emailClick.clicks}</td>
                    <td className="py-3 px-4 text-right text-slate-600">
                      {new Date(emailClick.lastClickedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination footer */}
          <div className="flex items-center justify-between p-4 border-t text-sm text-slate-500">
            <span>Showing 1 to {linkActivity.emailClicks.length} of {linkActivity.emailClicks.length} results</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" disabled>Next</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}