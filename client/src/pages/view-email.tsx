import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { EmailPreview } from "@/components/ui/email-preview";
import { DetailsTable } from "@/components/ui/details-table";
import { useState } from "react";

interface CampaignEmailDetails {
  id: string;
  title: string;
  subject: string;
  senderName: string;
  senderEmail: string;
  language: string;
  previewUrl: string;
  sentAt: string;
  emailHtml: string;
  clickMapEnabled: boolean;
  clickMapSupported: boolean;
  viewInBrowserUrl?: string;
}

export default function ViewEmailPage() {
  const [match, params] = useRoute("/campaign-report/:campaignId/view-email");
  const [clickMapOn, setClickMapOn] = useState<boolean>(true);
  
  const { data: campaignData, isLoading, error } = useQuery({
    queryKey: ['/api/campaigns', params?.campaignId, 'report'],
    enabled: !!params?.campaignId
  });

  // Transform data to email details structure
  const campaign: CampaignEmailDetails | null = campaignData ? {
    id: campaignData.id,
    title: campaignData.name,
    subject: campaignData.name.includes("Renovation") ? "🏠 Planning a Home Renovation? Don't Start Without This!" : campaignData.name,
    senderName: "Great daily Blog",
    senderEmail: "newsletter@greatdailyblog.com", 
    language: "English",
    previewUrl: `https://preview.mailerlite.io/preview/1396772/emails/150687983239486532`,
    sentAt: campaignData.sentAtISO,
    emailHtml: "<html><body>Email content placeholder</body></html>",
    clickMapEnabled: true,
    clickMapSupported: true,
    viewInBrowserUrl: `https://preview.mailerlite.io/preview/1396772/emails/150687983239486532`
  } : null;

  if (isLoading) {
    return (
      <div className="min-h-screen max-h-screen flex bg-gray-50">
        <div className="hidden lg:block fixed left-0 top-0 h-full">
          <Sidebar />
        </div>
        <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
          <Header />
          <div className="text-center py-8">Loading email...</div>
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
          <div className="text-center py-8 text-red-600">Error loading email details</div>
        </div>
      </div>
    );
  }

  const rows = [
    { label: "Subject", value: campaign.subject },
    {
      label: "Sender",
      value: (
        <span>
          {campaign.senderName} <span className="text-gray-500">({campaign.senderEmail})</span>
        </span>
      ),
    },
    { label: "Language", value: campaign.language },
    {
      label: "",
      value: (
        <div className="flex items-center gap-2">
          <input
            readOnly
            className="w-full md:w-auto truncate rounded border px-2 py-1 text-sm bg-gray-50"
            value={campaign.previewUrl}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              navigator.clipboard.writeText(campaign.previewUrl);
            }}
          >
            Copy URL
          </Button>
          <span className="text-sm text-gray-600">Click map</span>
          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={clickMapOn}
              onChange={(e) => setClickMapOn(e.target.checked)}
              disabled={!campaign.clickMapSupported}
            />
            <div className="h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-green-500 transition-colors"></div>
            <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
          </label>
          <Button variant="outline" size="sm">
            More
            <ChevronDown className="w-4 h-4 ml-1" />
          </Button>
        </div>
      ),
    },
  ];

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
              <h1 className="text-2xl font-semibold text-slate-900">{campaign.title}</h1>
              <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
                <span>📅</span>
                <span>Sent on {new Date(campaign.sentAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit'
                })} {new Date(campaign.sentAt).toLocaleTimeString('en-US', {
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
            <span className="pb-2 text-green-600 border-b-2 border-green-600 font-medium">View email</span>
            <span className="pb-2 text-slate-600">Subscriber activity</span>
            <Link href={`/campaign-report/${params?.campaignId}/link-activity`} className="pb-2 text-slate-600 hover:text-blue-600">
              Link activity
            </Link>
            <span className="pb-2 text-slate-600">Location data</span>
          </div>

          {/* Details Table */}
          <DetailsTable rows={rows} />

          {/* View in browser link */}
          <div className="mt-3 text-right">
            {campaign.viewInBrowserUrl && (
              <a
                href={campaign.viewInBrowserUrl}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
                target="_blank"
                rel="noreferrer"
              >
                View in browser
              </a>
            )}
          </div>

          {/* Email Preview */}
          <div className="mt-4 mb-8">
            <div className="rounded-lg border border-gray-200 overflow-hidden bg-white">
              <img 
                src="/api/placeholder/600/800" 
                alt="Email Template Preview" 
                className="w-full h-auto max-w-full"
                style={{ maxHeight: '1200px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}