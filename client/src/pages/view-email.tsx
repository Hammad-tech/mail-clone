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
  
  const { data: campaignData, isLoading, error } = useQuery<{ templateImageUrl?: string }>({
    queryKey: ['/api/campaigns', params?.campaignId, 'report'],
    enabled: !!params?.campaignId
  });

  // Transform data to email details structure
  const campaign: CampaignEmailDetails | null = campaignData ? {
    id: (campaignData as any).id,
    title: (campaignData as any).name,
    subject: ((campaignData as any).name && (campaignData as any).name.includes("Renovation")) ? "🏠 Planning a Home Renovation? Don't Start Without This!" : (campaignData as any).name || "Campaign Email",
    senderName: "Great daily Blog",
    senderEmail: "newsletter@greatdailyblog.com", 
    language: "English",
    previewUrl: `https://preview.mailerlite.io/preview/1396772/emails/150687983239486532`,
    sentAt: (campaignData as any).sentAtISO || new Date().toISOString(),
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
    { label: "Subject", value: "🏠 Planning a Home Renovation? Don't Start Without This!" },
    { label: "Sender", value: "Great daily Blog (newsletter@greatdailyblog.com)" },
    { label: "Language", value: "English" },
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

          {/* URL and Controls Row */}
          <div className="mt-4 flex items-center gap-3 bg-gray-50 p-3 rounded border">
            <input
              readOnly
              className="flex-1 px-3 py-2 text-sm border rounded bg-white"
              value="https://preview.mailerlite.io/preview/1396772/emails/150687983239486532"
            />
            <Button variant="outline" size="sm">
              Copy URL
            </Button>
            <span className="text-sm text-gray-600">Click map</span>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={clickMapOn}
                onChange={(e) => setClickMapOn(e.target.checked)}
              />
              <div className="h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-green-500 transition-colors"></div>
              <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
            </label>
            <Button variant="outline" size="sm">
              More
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* View in browser link */}
          <div className="mt-3 text-right">
            <a
              href="https://preview.mailerlite.io/preview/1396772/emails/150687983239486532"
              className="text-sm text-gray-600 hover:text-gray-900 underline"
              target="_blank"
              rel="noreferrer"
            >
              View in browser
            </a>
          </div>

          {/* Email Preview */}
          <div className="mt-4 mb-8">
            <div className="rounded-lg border border-gray-200 overflow-hidden bg-black">
              {campaignData?.templateImageUrl ? (
                // Show uploaded template image
                <div className="w-full bg-white">
                  <img 
                    src={campaignData.templateImageUrl} 
                    alt="Email Template" 
                    className="w-full h-auto"
                  />
                </div>
              ) : (
                // Show default content when no template image
                <div className="w-full bg-black text-white p-8 min-h-[800px] flex flex-col items-center">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="text-orange-500 text-2xl font-bold mb-2">Great Daily Blog</div>
                    <div className="text-sm text-gray-400">HOME RENOVATION</div>
                  </div>

                  {/* Main Content */}
                  <div className="max-w-md text-center">
                    <div className="mb-6">
                      <div className="w-48 h-32 bg-gray-600 rounded mx-auto mb-4 flex items-center justify-center">
                        <span className="text-gray-400">🔨 Construction Tools</span>
                      </div>
                    </div>
                    
                    <h1 className="text-xl font-bold mb-4">
                      Renovating? Avoid costly mistakes with these expert tips! 🏠 ✨
                    </h1>
                    
                    <p className="text-gray-300 text-sm mb-6">
                      A successful home renovation isn't just about picking colors and materials—it's about careful planning and smart decision-making to avoid costly mistakes.
                    </p>
                    
                    <div className="text-left text-sm text-gray-300 mb-6">
                      <div className="mb-2">✅ In this blog, you'll discover:</div>
                      <div className="mb-1">🟢 The most overlooked steps in home renovation</div>
                      <div className="mb-1">🟢 How to budget wisely and avoid overspending</div>
                      <div className="mb-1">🟢 Key tips for choosing the right contractor</div>
                      <div className="mb-1">🟢 The top safety things for the job</div>
                    </div>
                    
                    <p className="text-gray-300 text-sm mb-6">
                      Whether you're upgrading elements or improving functionality, this step-by-step guide will help you steer clear of your dream home in a timely fashion.
                    </p>
                    
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium mb-8">
                      Read Full Story
                    </button>
                  </div>

                  {/* Footer */}
                  <div className="mt-auto">
                    <div className="text-center text-gray-400 text-sm mb-4">
                      <div className="mb-2">Latest stories</div>
                      <div className="mb-2">Are you ready for a journey through the most captivating narratives of the week? Our "Latest Week Stories" section is here to satisfy your thirst for knowledge, inspiration, and creativity.</div>
                      <div className="mb-4">
                        <strong>Navigating the Maze: A Guide to Choosing the Right Mortgage</strong>
                      </div>
                      <div className="mb-4">Read more</div>
                      <div className="mb-4">Great Daily Blog</div>
                      <div className="flex justify-center space-x-3">
                        <span>📧</span>
                        <span>📱</span>
                        <span>🌐</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}