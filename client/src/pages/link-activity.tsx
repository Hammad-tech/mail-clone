import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function LinkActivityPage() {
  const { campaignId } = useParams();

  const { data: linkActivity } = useQuery({
    queryKey: ["/api/campaigns", campaignId, "link-activity"],
  });

  // Mock data for link activity
  const links = [
    {
      label: "Construction Tools",
      url: "https://greatdailyblog.com/construction-tools",
      uniqueClicks: 142,
      totalClicks: 198,
      clickRate: 0.81
    },
    {
      label: "Home Renovation Guide", 
      url: "https://greatdailyblog.com/renovation-guide",
      uniqueClicks: 89,
      totalClicks: 125,
      clickRate: 0.51
    },
    {
      label: "Contact Us",
      url: "https://greatdailyblog.com/contact",
      uniqueClicks: 45,
      totalClicks: 52,
      clickRate: 0.26
    }
  ];

  const emailClicks = [
    { email: "user1@example.com", clicks: 3, lastClicked: "2025-04-07 15:23" },
    { email: "user2@example.com", clicks: 2, lastClicked: "2025-04-07 14:15" },
    { email: "user3@example.com", clicks: 1, lastClicked: "2025-04-07 13:45" },
    { email: "user4@example.com", clicks: 1, lastClicked: "2025-04-07 12:30" },
    { email: "user5@example.com", clicks: 2, lastClicked: "2025-04-07 11:22" }
  ];

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        <Header />
        
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              className="mb-4 text-gray-600 hover:text-gray-900"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Campaign Report
            </Button>
            <h1 className="text-2xl font-medium text-gray-900 mb-2">Link Activity</h1>
            <p className="text-gray-600">Detailed click tracking for campaign links</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Link Performance Summary */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Link Performance</h3>
              <div className="space-y-4">
                {links.map((link, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{link.label}</h4>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 mb-2 break-all">{link.url}</p>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">Unique clicks</div>
                        <div className="font-semibold">{link.uniqueClicks}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Total clicks</div>
                        <div className="font-semibold">{link.totalClicks}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Click rate</div>
                        <div className="font-semibold">{link.clickRate}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Clicks */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Clicks</h3>
              <div className="space-y-3">
                {emailClicks.map((click, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div>
                      <div className="font-medium text-gray-900">{click.email}</div>
                      <div className="text-sm text-gray-500">Last clicked: {click.lastClicked}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{click.clicks}</div>
                      <div className="text-sm text-gray-500">clicks</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Click Timeline Chart */}
          <Card className="p-6 mt-6">
            <h3 className="text-lg font-semibold mb-4">Click Timeline</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">Click Activity Over Time</h4>
                <p className="text-sm text-gray-600">
                  Interactive timeline chart showing click patterns throughout the day
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}