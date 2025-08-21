import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown, Copy } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

interface CampaignReport {
  id: string;
  name: string;
  sentAtISO: string;
  emailHtml: string;
}

export default function ViewEmailPage() {
  const [match, params] = useRoute("/campaign-report/:campaignId/view-email");
  
  const { data: campaign, isLoading, error } = useQuery<CampaignReport>({
    queryKey: ['/api/campaigns', params?.campaignId, 'report'],
    enabled: !!params?.campaignId
  });

  if (isLoading) {
    return (
      <div className="min-h-screen max-h-screen flex bg-gray-50">
        <div className="hidden lg:block fixed left-0 top-0 h-full">
          <Sidebar />
        </div>
        <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
          <Header />
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="text-center py-8">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !campaign) {
    return (
      <div className="min-h-screen max-h-screen flex bg-gray-50">
        <div className="hidden lg:block fixed left-0 top-0 h-full">
          <Sidebar />
        </div>
        <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
          <Header />
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="text-center py-8 text-red-600">Error loading campaign</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-50">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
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
              <h1 className="text-2xl font-semibold text-slate-900">{campaign.name}</h1>
              <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
                <span>📅</span>
                <span>Sent on {new Date(campaign.sentAtISO).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</span>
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
            <span className="pb-2 text-blue-600 border-b-2 border-blue-600 font-medium">View email</span>
            <span className="pb-2 text-slate-600">Subscriber activity</span>
            <span className="pb-2 text-slate-600">Link activity</span>
            <span className="pb-2 text-slate-600">Location data</span>
          </div>

          {/* Details section */}
          <div className="bg-white rounded border mb-6">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-medium text-slate-900">Details</h3>
            </div>
            <div className="px-6 py-4 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-slate-500 mb-1">Subject</div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-600">🏡</span>
                    <span className="font-medium">Planning a Home Renovation? Don't Start Without This!</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Sender</div>
                  <div className="font-medium">Great daily Blog (newsletter@greatdailyblog.com)</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Language</div>
                  <div className="font-medium">English</div>
                </div>
              </div>
              
              {/* URL and actions row */}
              <div className="flex items-center gap-4 pt-4 border-t">
                <div className="flex-1 bg-gray-50 border rounded px-3 py-2 text-sm text-slate-600">
                  https://preview.mailerlite.io/preview/1396772/emails/100678632c
                </div>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Copy className="w-4 h-4" />
                  Copy URL
                </Button>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600">Click map</span>
                  <div className="relative">
                    <input type="checkbox" className="sr-only" />
                    <div className="w-11 h-6 bg-green-500 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-slate-600">
                    More
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* View in browser link */}
          <div className="text-right mb-4">
            <a href="#" className="text-sm text-blue-600 hover:underline">View in browser</a>
          </div>

          {/* Email preview */}
          <div className="bg-white border rounded">
            <div 
              className="w-full"
              dangerouslySetInnerHTML={{ __html: campaign.emailHtml }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}