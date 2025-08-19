import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Header } from "@/components/layout/header";
import { MetricCard } from "@/components/ui/metric-card";
import { SubscribersChart } from "@/components/ui/subscribers-chart";
import { Button } from "@/components/ui/button";
import { X, Users, UserPlus, Plus } from "lucide-react";
import type { DashboardMetrics, Campaign, CampaignPerformance } from "@shared/schema";

export default function Dashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"]
  });

  const { data: latestCampaign } = useQuery<Campaign>({
    queryKey: ["/api/campaigns/latest"]
  });

  const { data: campaignPerformance = [] } = useQuery<CampaignPerformance[]>({
    queryKey: ["/api/dashboard/campaign-performance"]
  });

  if (metricsLoading) {
    return (
      <div className="min-h-screen max-h-screen flex bg-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-y-auto">
          <Header />
          <main className="flex-1 p-6 bg-gray-50">
            <div className="flex items-center justify-center h-64">
              <div className="text-gray-500">Loading dashboard...</div>
            </div>
          </main>
        </div>
        <MobileNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <Sidebar />
      
      <div className="flex flex-col flex-1 overflow-y-auto">
        <Header />
        
        <main className="flex-1 p-6 bg-gray-50">
          
          {/* Welcome Banner */}
          <div className="mb-8 bg-gradient-to-r from-brand/10 to-brand/5 border border-brand/20 rounded-xl p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Welcome back, Great Daily Blog!</h2>
                <p className="text-gray-600 mb-4">Track your email marketing performance and grow your subscriber base.</p>
                <Button className="bg-brand text-white hover:bg-brand-dark">
                  Create Campaign
                </Button>
              </div>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-500 p-1">
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Latest Campaign */}
          {latestCampaign && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Latest campaign</h3>
                <a href="/campaigns" className="text-brand hover:text-brand-dark font-medium">View report</a>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={latestCampaign.imageUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80"} 
                      alt={latestCampaign.title} 
                      className="w-20 h-14 object-cover rounded-lg border border-gray-200" 
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{latestCampaign.title}</h4>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                        <span>{latestCampaign.type}</span>
                        <span>•</span>
                        <span>Sent {latestCampaign.sentAt ? new Date(latestCampaign.sentAt).toLocaleDateString() : 'Not sent'}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 mb-1">Recipients</div>
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="font-semibold text-gray-900">
                            {latestCampaign.deliveredCount ?? 0}/{latestCampaign.recipientCount ?? 0}
                          </div>
                          <div className="text-xs text-gray-500">Delivered</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-gray-900">
                            {(latestCampaign.recipientCount ?? 0) > 0 
                              ? (((latestCampaign.openedCount ?? 0) / (latestCampaign.recipientCount ?? 1)) * 100).toFixed(1)
                              : "0.0"
                            }%
                          </div>
                          <div className="text-xs text-gray-500">Opened</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-gray-900">
                            {(latestCampaign.recipientCount ?? 0) > 0 
                              ? (((latestCampaign.clickedCount ?? 0) / (latestCampaign.recipientCount ?? 1)) * 100).toFixed(1)
                              : "0.0"
                            }%
                          </div>
                          <div className="text-xs text-gray-500">Clicked</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Performance Overview */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Performance overview</h3>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600">Last 30 days</span>
                <Button variant="outline" size="sm">
                  Export
                </Button>
              </div>
            </div>
            
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricCard
                title="Total subscribers"
                value={metrics?.totalSubscribers?.toLocaleString() || "0"}
                subtitle="subscribers in total"
                icon={<Users className="w-6 h-6 text-blue-600" />}
                iconBgColor="bg-blue-100"
                bottomText="New subscribers today"
                bottomValue={metrics?.newSubscribersToday || 0}
              />

              <MetricCard
                title="New subscribers this month"
                value={metrics?.newSubscribersThisMonth || 0}
                icon={<UserPlus className="w-6 h-6 text-green-600" />}
                iconBgColor="bg-green-100"
                bottomText="Unsubscribed"
                bottomValue={metrics?.unsubscribedThisMonth || 0}
              />

              <MetricCard
                title="New"
                value={metrics?.newSubscribersThisMonth || 0}
                icon={<Plus className="w-6 h-6 text-purple-600" />}
                iconBgColor="bg-purple-100"
                bottomText="Unsubscribed"
                bottomValue={metrics?.unsubscribedThisMonth || 0}
              />
            </div>

            {/* Subscribers Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
              <h4 className="text-base font-semibold text-gray-900 mb-4">Subscribers</h4>
              <SubscribersChart />
            </div>
          </div>

          {/* Campaigns Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Campaigns</h3>
              <a href="/campaigns" className="text-brand hover:text-brand-dark font-medium">Show more</a>
            </div>
            
            {/* Campaign Performance Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h4 className="font-medium text-gray-900">Campaign performance by launch date</h4>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Campaigns</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Emails</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sent</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Opened</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clicked</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unsubscribed</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Spam complaints</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {campaignPerformance.length > 0 ? (
                      campaignPerformance.map((perf) => (
                        <tr key={perf.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.period}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.campaignCount}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.emailCount}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.sentRate}%</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.openRate}%</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.clickRate}%</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.unsubscribeRate}%</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{perf.spamRate}%</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500">
                          No campaign performance data available
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Automations Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Automations</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Active automation workflows</h4>
                  <span className="text-2xl font-bold text-gray-900">{metrics?.activeAutomations || 0}</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subscribers in the queue</span>
                    <span className="font-medium">{metrics?.subscribersInQueue || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Completed automations</span>
                    <span className="font-medium">{metrics?.completedAutomations || 0}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Emails sent</h4>
                  <span className="text-2xl font-bold text-gray-900">{metrics?.automationEmailsSent || 0}</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Unsubscribed</span>
                    <span className="font-medium">{metrics?.automationUnsubscribed || 0}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Forms Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Forms</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Active forms</h4>
                  <span className="text-2xl font-bold text-gray-900">{metrics?.activeForms || 0}</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Signups</span>
                    <span className="font-medium">{metrics?.formSignups || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg. Conversion rate</span>
                    <span className="font-medium">{metrics?.formConversionRate || "0.00"}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-900">Published sites</h4>
                  <span className="text-2xl font-bold text-gray-900">{metrics?.publishedSites || 0}</span>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Signups</span>
                    <span className="font-medium">{metrics?.siteSignups || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg. Conversion rate</span>
                    <span className="font-medium">{metrics?.siteConversionRate || "0.00"}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Panel Button */}
          <div className="mb-8">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-yellow-900 mb-2">Admin Panel Access</h4>
                  <p className="text-yellow-700 text-sm">Access the admin panel to manually edit all dashboard statistics and data.</p>
                </div>
                <a href="/admin" className="bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-yellow-700 transition-colors">
                  Open Admin Panel
                </a>
              </div>
            </div>
          </div>

        </main>
      </div>

      <MobileNav />
    </div>
  );
}
