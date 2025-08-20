import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, TrendingDown, Users, Mail, Eye, MousePointer, X, Plus, FileText, Globe, Zap, ShoppingBag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";
import type { Campaign, DashboardMetrics, CampaignPerformance } from "@shared/schema";

// Chart component will be added later

export default function Dashboard() {
  // Fetch dashboard data
  const { data: metrics, isLoading: metricsLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: latestCampaign, isLoading: campaignLoading } = useQuery<Campaign>({
    queryKey: ["/api/campaigns/latest"],
  });

  const { data: campaignPerformance, isLoading: performanceLoading } = useQuery<CampaignPerformance[]>({
    queryKey: ["/api/dashboard/campaign-performance"],
  });

  const { data: subscriberGrowth, isLoading: growthLoading } = useQuery({
    queryKey: ["/api/dashboard/subscriber-growth"],
  });

  if (metricsLoading || campaignLoading || performanceLoading || growthLoading) {
    return (
      <div className="min-h-screen max-h-screen flex bg-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-y-auto">
          <main className="flex-1 p-6 lg:p-8 xl:p-11 2xl:p-16 bg-gray-50">
            <div className="space-y-8">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          </main>
        </div>
        <MobileNav />
      </div>
    );
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not sent";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  const formatDateTime = (dateString: string | Date | null) => {
    if (!dateString) return "Not sent";
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  };

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <Sidebar />
      
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="xl:container mx-auto">
            <div className="pt-6 xl:pb-4 px-8 xl:px-11 2xl:px-16">
              {/* Top header bar - hidden on mobile, shown on desktop */}
              <div className="hidden lg:flex justify-between items-center mb-8">
                {/* Account info */}
                <div className="flex items-center space-x-5">
                  <div className="flex items-center space-x-3">
                    <div className="rounded flex h-7 w-7 items-center justify-center">
                      <div className="rounded h-7 w-7 bg-gray-300 bg-center bg-no-repeat bg-white"></div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs tracking-wide text-black font-medium">MailerLite Clone</span>
                      <span className="text-xs tracking-wide text-black text-opacity-50 leading-4">Free plan</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Upgrade
                  </Button>
                </div>

                {/* Right side controls */}
                <div className="flex items-center space-x-4">
                  {/* Apps menu */}
                  <Button variant="ghost" size="sm" className="p-2 bg-gray-200 hover:bg-opacity-75">
                    <Plus className="w-4 h-4" />
                  </Button>
                  
                  {/* Help menu */}
                  <Button variant="ghost" size="sm" className="p-2 bg-gray-200 hover:bg-opacity-75">
                    <span className="text-xs font-semibold">Help</span>
                  </Button>

                  {/* Notifications */}
                  <Button variant="ghost" size="sm" className="p-2 bg-gray-200 hover:bg-opacity-75 relative">
                    <span className="text-xs">🔔</span>
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
                  </Button>

                  {/* User menu */}
                  <Button variant="ghost" size="sm" className="p-2 bg-gray-200 hover:bg-opacity-75">
                    <span className="text-xs">👤</span>
                  </Button>
                </div>
              </div>

              {/* Page title */}
              <div className="pb-8">
                <h1 className="text-2xl font-semibold text-black">Dashboard</h1>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <main className="px-6 lg:px-8 xl:px-11 2xl:px-16 pt-8 xl:pb-10 2xl:pb-16 pb-32">
          <div className="space-y-10">
            {/* Last sent campaign */}
            {latestCampaign && latestCampaign.id && (
              <Card className="border-none shadow-sm">
                <CardContent className="p-0">
                  <div className="p-6">
                    <h3 className="text-sm font-medium text-gray-500 mb-4">Last sent campaign</h3>
                    <div className="flex items-center space-x-4">
                      <img 
                        src={latestCampaign.imageUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80"} 
                        alt={latestCampaign.title} 
                        className="w-20 h-14 object-cover rounded-lg border border-gray-200 cursor-pointer" 
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-black">{latestCampaign.title}</h4>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                          <span className="capitalize">{latestCampaign.type}</span>
                          <span>•</span>
                          <span>Sent {formatDateTime(latestCampaign.sentAt)}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600 mb-1">Recipients</div>
                        <div className="flex items-center space-x-4">
                          <div className="text-center">
                            <div className="font-semibold text-black">
                              {latestCampaign.deliveredCount ?? 0}/{latestCampaign.recipientCount ?? 0}
                            </div>
                            <div className="text-xs text-gray-500">Delivered</div>
                          </div>
                          <div className="text-center">
                            <div className="font-semibold text-black">
                              {(latestCampaign.recipientCount ?? 0) > 0 
                                ? (((latestCampaign.openedCount ?? 0) / (latestCampaign.recipientCount ?? 1)) * 100).toFixed(1)
                                : "0.0"
                              }%
                            </div>
                            <div className="text-xs text-gray-500">Opened</div>
                          </div>
                          <div className="text-center">
                            <div className="font-semibold text-black">
                              {(latestCampaign.recipientCount ?? 0) > 0 
                                ? (((latestCampaign.clickedCount ?? 0) / (latestCampaign.recipientCount ?? 1)) * 100).toFixed(1)
                                : "0.0"
                              }%
                            </div>
                            <div className="text-xs text-gray-500">Clicked</div>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Performance overview */}
            <Card className="border-none shadow-sm">
              <CardHeader className="border-b border-gray-200 border-opacity-75">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-black">Performance overview</CardTitle>
                  <div className="flex items-center space-x-3">
                    <Button variant="outline" size="sm">
                      Last 30 days
                    </Button>
                    <Button variant="outline" size="sm">
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-0">
                <div className="border-t border-gray-200 border-opacity-75 divide-y divide-gray-200 divide-opacity-75">
                  
                  {/* Subscribers section */}
                  <div className="p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="p-2 bg-blue-100 rounded">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-black">Subscribers</h3>
                    </div>
                    
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Total subscribers */}
                      <div>
                        <div className="text-3xl font-bold text-black mb-2">
                          {metrics?.totalSubscribers?.toLocaleString() || "0"}
                        </div>
                        <div className="text-sm text-gray-600 mb-4">Total active subscribers</div>
                        <div className="text-sm text-gray-600">
                          <span className="font-medium">Want more subscribers?</span> Grow your email list with{" "}
                          <a href="/forms" className="text-green-600 hover:underline">signup forms</a>
                        </div>
                      </div>

                      {/* Stats grid */}
                      <div className="lg:col-span-2 grid lg:grid-cols-2 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 divide-opacity-75">
                        <div className="lg:pl-6">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.newSubscribersToday || 0}
                          </div>
                          <div className="text-sm text-gray-600">New subscribers today</div>
                        </div>
                        <div className="lg:pl-6 pt-6 lg:pt-0">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.newSubscribersThisMonth || 0}
                          </div>
                          <div className="text-sm text-gray-600">New subscribers this month</div>
                        </div>
                      </div>
                    </div>

                    {/* Subscriber chart */}
                    <div className="mt-8">
                      <h4 className="text-base font-semibold text-black mb-4">Subscribers</h4>
                      <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500 text-sm">
                        Subscriber growth chart
                      </div>
                    </div>
                  </div>

                  {/* Campaigns section */}
                  <div className="p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="p-2 bg-green-100 rounded">
                        <Mail className="w-5 h-5 text-green-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-black">Campaigns</h3>
                    </div>
                    
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Campaign performance */}
                      <div>
                        <div className="text-3xl font-bold text-black mb-2">
                          {campaignPerformance && campaignPerformance.length > 0 
                            ? campaignPerformance[0].campaignCount || 0 
                            : 0}
                        </div>
                        <div className="text-sm text-gray-600 mb-4">Campaigns sent</div>
                      </div>

                      {/* Stats grid */}
                      <div className="lg:col-span-2 grid lg:grid-cols-2 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 divide-opacity-75">
                        <div className="lg:pl-6">
                          <div className="text-2xl font-bold text-black">
                            {campaignPerformance && campaignPerformance.length > 0 
                              ? campaignPerformance[0].emailCount || 0 
                              : 0}
                          </div>
                          <div className="text-sm text-gray-600">Emails sent</div>
                        </div>
                        <div className="lg:pl-6 pt-6 lg:pt-0">
                          <div className="text-2xl font-bold text-black">
                            {campaignPerformance && campaignPerformance.length > 0 
                              ? `${campaignPerformance[0].openRate}%` 
                              : "0.0%"}
                          </div>
                          <div className="text-sm text-gray-600">Avg. open rate</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Automations section */}
                  <div className="p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="p-2 bg-purple-100 rounded">
                        <Zap className="w-5 h-5 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-black">Automation</h3>
                    </div>
                    
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Active automations */}
                      <div>
                        <div className="text-3xl font-bold text-black mb-2">
                          {metrics?.activeAutomations || 0}
                        </div>
                        <div className="text-sm text-gray-600 mb-4">Active automations</div>
                        <div className="text-sm text-gray-600">
                          Save time by setting up{" "}
                          <a href="/automation" className="text-green-600 hover:underline">email automations</a>
                        </div>
                      </div>

                      {/* Stats grid */}
                      <div className="lg:col-span-2 grid lg:grid-cols-2 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 divide-opacity-75">
                        <div className="lg:pl-6">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.subscribersInQueue || 0}
                          </div>
                          <div className="text-sm text-gray-600">Subscribers in queue</div>
                        </div>
                        <div className="lg:pl-6 pt-6 lg:pt-0">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.completedAutomations || 0}
                          </div>
                          <div className="text-sm text-gray-600">Completed this month</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Forms section */}
                  <div className="p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="p-2 bg-yellow-100 rounded">
                        <FileText className="w-5 h-5 text-yellow-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-black">Forms</h3>
                    </div>
                    
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Active forms */}
                      <div>
                        <div className="text-3xl font-bold text-black mb-2">
                          {metrics?.activeForms || 0}
                        </div>
                        <div className="text-sm text-gray-600 mb-4">All forms</div>
                        <div className="text-sm text-gray-600">
                          Make it easy for people to share their email with you by using{" "}
                          <a href="/forms" className="text-green-600 hover:underline">signup forms</a>
                        </div>
                      </div>

                      {/* Stats grid */}
                      <div className="lg:col-span-2 grid lg:grid-cols-2 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 divide-opacity-75">
                        <div className="lg:pl-6">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.formSignups || 0}
                          </div>
                          <div className="text-sm text-gray-600">Signups this month</div>
                        </div>
                        <div className="lg:pl-6 pt-6 lg:pt-0">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.formConversionRate || "0.00"}%
                          </div>
                          <div className="text-sm text-gray-600">Avg. conversion rate</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sites section */}
                  <div className="p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="p-2 bg-indigo-100 rounded">
                        <Globe className="w-5 h-5 text-indigo-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-black">Sites</h3>
                    </div>
                    
                    <div className="grid lg:grid-cols-3 gap-8">
                      {/* Published sites */}
                      <div>
                        <div className="text-3xl font-bold text-black mb-2">
                          {metrics?.publishedSites || 0}
                        </div>
                        <div className="text-sm text-gray-600 mb-4">All sites</div>
                        <div className="text-sm text-gray-600">
                          Create beautiful landing pages and websites with our{" "}
                          <a href="/sites" className="text-green-600 hover:underline">drag & drop builder</a>
                        </div>
                      </div>

                      {/* Stats grid */}
                      <div className="lg:col-span-2 grid lg:grid-cols-2 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 divide-opacity-75">
                        <div className="lg:pl-6">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.siteSignups || 0}
                          </div>
                          <div className="text-sm text-gray-600">Signups this month</div>
                        </div>
                        <div className="lg:pl-6 pt-6 lg:pt-0">
                          <div className="text-2xl font-bold text-black">
                            {metrics?.siteConversionRate || "0.00"}%
                          </div>
                          <div className="text-sm text-gray-600">Avg. conversion rate</div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
      
      <MobileNav />
    </div>
  );
}