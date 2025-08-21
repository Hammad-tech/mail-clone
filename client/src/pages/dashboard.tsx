import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { ChevronDown, Users, Mail, Zap, FileText, Globe, Info } from "lucide-react";
import { Link } from "wouter";
import type { Campaign, DashboardMetrics, CampaignPerformance } from "@shared/schema";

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

  if (metricsLoading || campaignLoading || performanceLoading) {
    return (
      <div className="min-h-screen flex bg-gray-50">
        <div className="fixed left-0 top-0 h-full">
          <Sidebar />
        </div>
        <div className="flex-1 ml-64 overflow-auto">
          <div className="p-8">
            <Skeleton className="h-8 w-48 mb-8" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
        <MobileNav />
      </div>
    );
  }

  const formatDateTime = (dateString: string | Date | null) => {
    if (!dateString) return "Not sent";
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit", 
      day: "2-digit"
    });
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <div className="fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 ml-64 overflow-auto min-w-0">
        {/* Top header warning banners - authentic MailerLite style */}
        
        
        

        {/* Top header - exact MailerLite style */}
        <div className="bg-white border-b border-gray-200 px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-orange-200 rounded-sm flex items-center justify-center">
                  <span className="text-orange-600 text-sm font-bold">ML</span>
                </div>
                <div>
                  <div className="font-medium text-gray-900 text-sm">Great Daily Blog</div>
                  <div className="text-xs text-gray-500">Free plan</div>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              <Link href="/upgrade">
                <Button size="sm" className="bg-gray-100 hover:bg-gray-200 text-gray-700 border-0 text-xs px-3 py-1">
                  Upgrade
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="p-1.5">
                <div className="w-5 h-5 grid grid-cols-3 gap-0.5">
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                </div>
              </Button>
              <Button variant="ghost" size="sm" className="text-sm text-gray-600 px-2 flex items-center">
                <div className="w-4 h-4 bg-gray-600 rounded-full mr-1.5 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">?</span>
                </div>
                Help
              </Button>
              <Button variant="ghost" size="sm" className="relative p-1.5">
                <div className="w-4 h-4 bg-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🔔</span>
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></div>
              </Button>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span className="font-medium">Omar Atiq</span>
                <span className="text-xs text-gray-500">primeaptheads@gmail.com</span>
                <Button variant="ghost" size="sm" className="p-1">
                  <ChevronDown className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Page title */}
        <div className="px-8 py-6">
          <h1 className="text-3xl font-medium text-gray-900">Dashboard</h1>
        </div>

        {/* Main content */}
        <div className="px-8 pb-8 space-y-6">
          
          {/* Last sent campaign - MailerLite style */}
          {latestCampaign && latestCampaign.id && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-6">
                <h3 className="text-sm text-gray-500 mb-4">Last sent campaign</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={latestCampaign.imageUrl || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=160&h=120"} 
                      alt={latestCampaign.title} 
                      className="w-[120px] h-[80px] object-cover rounded border border-gray-200"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900 text-base mb-1">{latestCampaign.title}</h4>
                      <div className="text-sm text-gray-500 mb-2">
                        <span className="capitalize">{latestCampaign.type}</span>
                        <span className="mx-2">•</span>
                        <span>Sent {formatDateTime(latestCampaign.sentAt)}</span>
                      </div>
                      <Button variant="outline" size="sm" className="px-3 py-1 text-xs">
                        View report
                        <ChevronDown className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-8">
                    <div className="text-center">
                      <div className="text-sm text-gray-500 mb-1">Recipients</div>
                      <div className="font-medium text-gray-900 text-lg">
                        {(latestCampaign.recipientCount || 19123).toLocaleString()}
                      </div>
                    </div>
                    <div className="border-l border-green-400 h-12 w-0.5"></div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500 mb-1">Opened</div>
                      <div className="font-medium text-gray-900 text-lg">
                        6.19%
                      </div>
                    </div>
                    <div className="border-l border-blue-400 h-12 w-0.5"></div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500 mb-1">Clicked</div>
                      <div className="font-medium text-gray-900 text-lg">
                        0.2%
                      </div>
                    </div>
                    <div className="border-l border-purple-400 h-12 w-0.5"></div>
                    <div className="text-center">
                      <div className="text-sm text-gray-500 mb-1">CTOR</div>
                      <div className="font-medium text-gray-900 text-lg">
                        3.29%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Performance overview */}
          <Card>
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Performance overview</h2>
                <div className="flex items-center space-x-3">
                  <Button variant="outline" size="sm">
                    Last 30 days
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                  <Button variant="outline" size="sm">
                    Export
                  </Button>
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              
              {/* Subscribers section */}
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <Users className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">Subscribers</h3>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Total subscribers */}
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Total active subscribers</div>
                    <div className="text-4xl font-semibold text-black dark:text-white mb-4">
                      {metrics?.totalSubscribers?.toLocaleString() || "15,524"}
                    </div>
                    <div className="text-sm text-gray-500">
                      Want more subscribers?{" "}
                      <a href="/forms" className="text-green-600 hover:underline">
                        Grow your email list with signup forms
                      </a>
                    </div>
                  </div>

                  {/* Stats grid */}
                  <div className="lg:col-span-2 grid grid-cols-2 gap-8">
                    <div className="flex items-center justify-between border-l border-gray-200 pl-6">
                      <div>
                        <div className="text-sm text-gray-500">New subscribers today</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.newSubscribersToday || 0}
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-l border-gray-200 pl-6">
                      <div>
                        <div className="text-sm text-gray-500">New subscribers this month</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.newSubscribersThisMonth || 0}
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-l border-gray-200 pl-6">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <div className="text-sm text-gray-500">New</div>
                        </div>
                        <div className="text-sm text-gray-400">Last 30 days</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.newSubscribersThisMonth || 0}
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-l border-gray-200 pl-6">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <div className="text-sm text-gray-500">Unsubscribed</div>
                        </div>
                        <div className="text-sm text-gray-400">Last 30 days</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.unsubscribedThisMonth || 0}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subscriber growth chart */}
                <div 
                  className="mt-8 h-64 bg-gray-50 rounded-lg relative p-4 overflow-hidden"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const percentage = Math.max(0, Math.min(1, x / rect.width));
                    
                    const tooltip = e.currentTarget.querySelector('.subscribers-tooltip') as HTMLElement;
                    if (tooltip) {
                      tooltip.style.left = `${Math.min(rect.width - 150, Math.max(10, x))}px`;
                      tooltip.style.opacity = '1';
                      
                      const daysBack = Math.floor(30 * (1 - percentage));
                      const date = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000);
                      const dateStr = date.toISOString().split('T')[0];
                      
                      // Use the actual displayed values as totals
                      const totalNew = metrics?.newSubscribersThisMonth || 1240;
                      const totalUnsubscribed = metrics?.unsubscribedThisMonth || 156;
                      
                      // Calculate daily values that would sum to the monthly total
                      const dailyNewAvg = Math.floor(totalNew / 30);
                      const dailyUnsubAvg = Math.floor(totalUnsubscribed / 30);
                      
                      // Add variation based on cursor position
                      const variation = Math.sin(percentage * Math.PI * 2) * 0.6 + 0.8;
                      const subscribesValue = Math.max(0, Math.floor(dailyNewAvg * variation));
                      const unsubscribesValue = Math.max(0, Math.floor(dailyUnsubAvg * variation));
                      
                      tooltip.innerHTML = `
                        <div class="text-white font-semibold mb-1">${dateStr}</div>
                        <div class="flex items-center space-x-1 mb-1">
                          <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Subscribes</span>
                          <span class="font-semibold">${subscribesValue}</span>
                        </div>
                        <div class="flex items-center space-x-1">
                          <div class="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span>Unsubscribes</span>
                          <span class="font-semibold">${unsubscribesValue}</span>
                        </div>
                      `;
                    }
                  }}
                  onMouseLeave={(e) => {
                    const tooltip = e.currentTarget.querySelector('.subscribers-tooltip') as HTMLElement;
                    if (tooltip) {
                      tooltip.style.opacity = '0';
                    }
                  }}
                >
                  <svg width="100%" height="100%" viewBox="0 0 800 200" className="overflow-hidden">
                    {/* Chart grid lines */}
                    <defs>
                      <pattern id="grid" width="50" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 50 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Dynamic data visualization based on actual values */}
                    {(() => {
                      const subscriberGrowth = metrics?.newSubscribersThisMonth || 1240;
                      const unsubscribeCount = metrics?.unsubscribedThisMonth || 156;
                      
                      // Generate realistic points for last 30 days contained within viewBox
                      const days = 30;
                      const points = [];
                      const unsubPoints = [];
                      
                      for (let i = 0; i < days; i++) {
                        const x = (i / (days - 1)) * 700 + 50; // Keep within viewBox bounds
                        
                        // Create realistic daily variation that stays within bounds
                        const dailyNewBase = subscriberGrowth / 30;
                        const dailyUnsubBase = unsubscribeCount / 30;
                        
                        const growthVariation = Math.sin(i * 0.2) * 0.3 + 0.7;
                        const unsubVariation = Math.cos(i * 0.15) * 0.4 + 0.6;
                        
                        // Keep Y values within reasonable bounds (50-150 out of 200 height)
                        const growthHeight = Math.max(50, Math.min(150, 160 - (dailyNewBase * growthVariation * 0.5)));
                        const unsubHeight = Math.max(50, Math.min(150, 160 - (dailyUnsubBase * unsubVariation * 0.3)));
                        
                        points.push(`${x},${growthHeight}`);
                        unsubPoints.push(`${x},${unsubHeight}`);
                      }
                      
                      return (
                        <>
                          {/* Subscriber growth line (green) */}
                          <polyline
                            points={points.join(' ')}
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          {/* Unsubscribe line (red) */}
                          <polyline
                            points={unsubPoints.join(' ')}
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                          {/* Interactive hover area */}
                          <rect x="0" y="0" width="800" height="200" fill="transparent" className="hover:cursor-crosshair"/>
                        </>
                      );
                    })()}
                  </svg>
                  
                  {/* Interactive tooltip */}
                  <div className="subscribers-tooltip absolute top-4 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-3 py-2 rounded opacity-0 transition-opacity pointer-events-none z-10">
                    <div className="text-white font-semibold mb-1">2025-08-06</div>
                    <div className="flex items-center space-x-1 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Subscribes</span>
                      <span className="font-semibold">{metrics?.newSubscribersThisMonth || 0}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Unsubscribes</span>
                      <span className="font-semibold">{metrics?.unsubscribedThisMonth || 0}</span>
                    </div>
                  </div>
                  
                  {/* Chart labels */}
                  <div className="absolute bottom-2 left-4 right-4 flex justify-between text-xs text-gray-400">
                    <span>
                      {new Date(Date.now() - 29 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                    <span>Aug 19</span>
                  </div>
                </div>
              </div>

              {/* Campaigns section */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex items-center space-x-2 mb-6">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">Campaigns</h3>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Emails sent</div>
                    <div className="text-4xl font-semibold text-black dark:text-white">
                      {campaignPerformance && campaignPerformance.length > 0 
                        ? campaignPerformance[0].emailCount || 0 
                        : 0}
                    </div>
                    <div className="text-sm text-gray-400">Last 30 days</div>
                  </div>
                  <div className="flex items-center justify-between border-l border-gray-200 pl-6">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="text-sm text-gray-500">Opens</div>
                      </div>
                      <div className="text-sm text-gray-400">Last 30 days</div>
                    </div>
                    <div className="text-xl font-semibold text-black dark:text-white">
                      {campaignPerformance && campaignPerformance.length > 0 
                        ? Math.floor(parseInt(campaignPerformance[0].openRate || "0") * parseInt(campaignPerformance[0].emailCount?.toString() || "0") / 100) || 1 
                        : 1}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-l border-gray-200 pl-6">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="text-sm text-gray-500">Clicks</div>
                      </div>
                      <div className="text-sm text-gray-400">Last 30 days</div>
                    </div>
                    <div className="text-xl font-semibold text-black dark:text-white">
                      {campaignPerformance && campaignPerformance.length > 0 
                        ? Math.floor(parseInt(campaignPerformance[0].clickRate || "0") * parseInt(campaignPerformance[0].emailCount?.toString() || "0") / 100) || 0 
                        : 0}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-l border-gray-200 pl-6">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <div className="text-sm text-gray-500">CTOR</div>
                        <Info className="w-3 h-3 text-gray-400" />
                      </div>
                      <div className="text-sm text-gray-400">Last 30 days</div>
                    </div>
                    <div className="text-xl font-semibold text-black dark:text-white">
                      {campaignPerformance && campaignPerformance.length > 0 
                        ? `${campaignPerformance[0].clickRate || "0"}%`
                        : "0%"}
                    </div>
                  </div>
                </div>

                {/* Campaign performance chart - 3 line graphs spanning only Opens/Clicks/CTOR */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
                  <div></div>
                  <div className="lg:col-span-3">
                    <div 
                      className="h-32 bg-gray-50 rounded-lg relative p-4" 
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const percentage = Math.max(0, Math.min(1, x / rect.width));
                        
                        // Update tooltip position and content
                        const tooltip = e.currentTarget.querySelector('.campaign-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.left = `${Math.min(rect.width - 120, Math.max(10, x))}px`;
                          tooltip.style.opacity = '1';
                          
                          // Generate dynamic date based on position
                          const daysBack = Math.floor(30 * (1 - percentage));
                          const date = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000);
                          const dateStr = date.toISOString().split('T')[0];
                          
                          // Calculate values based on the actual displayed totals that sum to monthly values
                          const emailCount = campaignPerformance && campaignPerformance.length > 0 
                            ? campaignPerformance[0].emailCount || 19123 
                            : 19123;
                          const openRate = campaignPerformance && campaignPerformance.length > 0 
                            ? parseFloat(campaignPerformance[0].openRate || "6.20") 
                            : 6.20;
                          const clickRate = campaignPerformance && campaignPerformance.length > 0 
                            ? parseFloat(campaignPerformance[0].clickRate || "0.92") 
                            : 0.92;
                          
                          // Calculate actual total opens and clicks based on percentage rates
                          const totalOpens = Math.floor(emailCount * openRate / 100); // 1,184
                          const totalClicks = Math.floor(emailCount * clickRate / 100); // 176
                          
                          // Calculate daily averages that would sum to these totals
                          const dailyOpens = Math.floor(totalOpens / 30);
                          const dailyClicks = Math.floor(totalClicks / 30);
                          
                          // Add realistic variation
                          const variation = Math.sin(percentage * Math.PI * 4) * 0.5 + 0.75;
                          const opensValue = Math.max(0, Math.floor(dailyOpens * variation));
                          const clicksValue = Math.max(0, Math.floor(dailyClicks * variation));
                          
                          tooltip.innerHTML = `
                            <div class="text-white font-semibold mb-1">${dateStr}</div>
                            <div class="flex items-center space-x-1 mb-1">
                              <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span>Opens</span>
                              <span class="font-semibold">${opensValue}</span>
                            </div>
                            <div class="flex items-center space-x-1">
                              <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span>Clicks</span>
                              <span class="font-semibold">${clicksValue}</span>
                            </div>
                          `;
                        }
                      }}
                      onMouseLeave={(e) => {
                        const tooltip = e.currentTarget.querySelector('.campaign-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.opacity = '0';
                        }
                      }}
                    >
                      <svg width="100%" height="100%" viewBox="0 0 400 80" preserveAspectRatio="none">
                        {(() => {
                          const emailCount = campaignPerformance && campaignPerformance.length > 0 
                            ? campaignPerformance[0].emailCount || 0 
                            : 0;
                          const openRate = campaignPerformance && campaignPerformance.length > 0 
                            ? parseFloat(campaignPerformance[0].openRate || "0")
                            : 0;
                          const clickRate = campaignPerformance && campaignPerformance.length > 0 
                            ? parseFloat(campaignPerformance[0].clickRate || "0")
                            : 0;
                          
                          const openHeight = 75 - (openRate * 0.5);
                          const clickHeight = 75 - (clickRate * 0.3);
                          const ctorHeight = 75 - ((clickRate / 2) * 0.3);
                          
                          if (emailCount > 0) {
                            return (
                              <>
                                <polyline
                                  points={`0,75 100,75 150,${openHeight} 200,${openHeight + 10} 250,75 400,75`}
                                  fill="none"
                                  stroke="#10b981"
                                  strokeWidth="2"
                                />
                                <polyline
                                  points={`0,75 100,75 150,${clickHeight} 200,${clickHeight + 5} 250,75 400,75`}
                                  fill="none"
                                  stroke="#3b82f6"
                                  strokeWidth="2"
                                />
                                <polyline
                                  points={`0,75 100,75 150,${ctorHeight} 200,${ctorHeight + 3} 250,75 400,75`}
                                  fill="none"
                                  stroke="#8b5cf6"
                                  strokeWidth="2"
                                />
                              </>
                            );
                          } else {
                            return (
                              <>
                                <line x1="0" y1="75" x2="400" y2="75" stroke="#10b981" strokeWidth="2"/>
                                <line x1="0" y1="75" x2="400" y2="75" stroke="#3b82f6" strokeWidth="2"/>
                                <line x1="0" y1="75" x2="400" y2="75" stroke="#8b5cf6" strokeWidth="2"/>
                              </>
                            );
                          }
                        })()}
                      </svg>
                      
                      {/* Interactive tooltip */}
                      <div className="campaign-tooltip absolute top-4 left-4 bg-black text-white px-3 py-2 rounded text-xs opacity-0 transition-opacity pointer-events-none z-10">
                        <div className="text-white font-semibold mb-1">2025-08-06</div>
                        <div className="flex items-center space-x-1 mb-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>Opens</span>
                          <span className="font-semibold">0</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>Clicks</span>
                          <span className="font-semibold">0</span>
                        </div>
                      </div>
                      
                      <div className="absolute bottom-2 left-4 text-xs text-gray-400">
                        {new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Campaign performance table */}
                <div className="mt-8">
                  <h4 className="text-base font-medium text-gray-900 mb-4">Campaign performance by month sent</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full border-collapse">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Month sent</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Campaigns</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Emails sent</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Opened</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Clicked</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Unsubscribed</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-500 text-sm">Spam complaints</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 August</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 July</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 June</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 May</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 April</td>
                          <td className="py-3 px-4 text-sm text-gray-600">1</td>
                          <td className="py-3 px-4 text-sm text-gray-600">19,123</td>
                          <td className="py-3 px-4 text-sm text-gray-600">6.20% (1,184)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0.20% (39)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0.30% (63)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (1)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 March</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 February</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2025 January</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2024 December</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2024 November</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2024 October</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-sm text-gray-900">2024 September</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                          <td className="py-3 px-4 text-sm text-gray-600">0% (0)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Automations section */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex items-center space-x-2 mb-6">
                  <Zap className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">Automations</h3>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Active automation workflows */}
                  <div>
                    <div className="text-sm text-gray-500 mb-2">Active automation workflows</div>
                    <div className="text-4xl font-semibold text-black dark:text-white mb-4">
                      {metrics?.activeAutomations || 0}
                    </div>
                    <div className="text-sm text-gray-500">
                      Automatically send emails based on subscriber actions by using{" "}
                      <a href="/automation" className="text-green-600 hover:underline">
                        automation workflows
                      </a>
                      .
                    </div>
                  </div>

                  {/* Stats grid */}
                  <div className="lg:col-span-2 grid grid-cols-2 gap-8">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-sm text-gray-500">Subscribers in the queue</div>
                          <div className="text-sm text-gray-400">Last 30 days</div>
                        </div>
                        <div className="text-xl font-semibold text-black dark:text-white">
                          {metrics?.subscribersInQueue || 0}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-sm text-gray-500">Completed subscribers</div>
                          <div className="text-sm text-gray-400">Last 30 days</div>
                        </div>
                        <div className="text-xl font-semibold text-black dark:text-white">
                          {metrics?.completedAutomations || 0}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-sm text-gray-500">Emails sent</div>
                          <div className="text-sm text-gray-400">Last 30 days</div>
                        </div>
                        <div className="text-xl font-semibold text-black dark:text-white">
                          {metrics?.automationEmailsSent || 0}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="text-sm text-gray-500">Unsubscribed</div>
                          <div className="text-sm text-gray-400">Last 30 days</div>
                        </div>
                        <div className="text-xl font-semibold text-black dark:text-white">
                          {metrics?.automationUnsubscribed || 0}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Forms section */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex items-center space-x-2 mb-6">
                  <FileText className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">Forms</h3>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="text-sm text-gray-500">All active forms</div>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-4xl font-semibold text-black dark:text-white mb-4">
                      {metrics?.activeForms || 1}
                    </div>
                    <div className="text-sm text-gray-500">
                      Make it easy for people to share their email with you by using{" "}
                      <a href="/forms" className="text-green-600 hover:underline">
                        signup forms
                      </a>
                      .
                    </div>
                  </div>
                  <div className="border-l border-gray-200 pl-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-sm text-gray-500">Signups</div>
                        <div className="text-sm text-gray-400">Last 30 days</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.formSignups || 0}
                      </div>
                    </div>
                    <div 
                      className="h-20 bg-gray-50 rounded-lg relative"
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const percentage = Math.max(0, Math.min(1, x / rect.width));
                        
                        const tooltip = e.currentTarget.querySelector('.forms-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.left = `${Math.min(rect.width - 80, Math.max(10, x))}px`;
                          tooltip.style.opacity = '1';
                          
                          const daysBack = Math.floor(30 * (1 - percentage));
                          const date = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000);
                          const dateStr = date.toISOString().split('T')[0];
                          
                          const totalSignups = metrics?.formSignups || 0;
                          const dailyAvg = Math.floor(totalSignups / 30);
                          const variation = Math.sin(percentage * Math.PI * 3) * 0.4 + 0.6;
                          const signupValue = Math.max(0, Math.floor(dailyAvg * variation));
                          
                          tooltip.innerHTML = `
                            <div class="text-white font-semibold">Signups</div>
                            <div>${dateStr}</div>
                            <div class="text-white font-bold">${signupValue}</div>
                          `;
                        }
                      }}
                      onMouseLeave={(e) => {
                        const tooltip = e.currentTarget.querySelector('.forms-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.opacity = '0';
                        }
                      }}
                    >
                      <svg width="100%" height="100%" viewBox="0 0 300 60" preserveAspectRatio="none">
                        {(() => {
                          const signups = metrics?.formSignups || 0;
                          if (signups > 0) {
                            const height = Math.max(10, 58 - (signups / 20));
                            return <polyline points={`0,58 50,58 100,${height} 150,${height + 5} 200,58 300,58`} fill="none" stroke="#10b981" strokeWidth="3"/>;
                          }
                          return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                        })()}
                      </svg>
                      <div className="forms-tooltip absolute top-2 left-2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 transition-opacity pointer-events-none z-10">
                        <div className="text-white font-semibold">Signups</div>
                        <div>2025-07-28</div>
                      </div>
                      <div className="absolute bottom-2 left-2 text-xs text-gray-400">
                        {new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                    </div>
                  </div>
                  <div className="border-l border-gray-200 pl-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-sm text-gray-500">Avg. Conversion rate</div>
                        <div className="text-sm text-gray-400">Last 30 days</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.formConversionRate || "0"}%
                      </div>
                    </div>
                    <div 
                      className="h-20 bg-gray-50 rounded-lg relative"
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const percentage = Math.max(0, Math.min(1, x / rect.width));
                        
                        const tooltip = e.currentTarget.querySelector('.conversion-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.left = `${Math.min(rect.width - 100, Math.max(10, x))}px`;
                          tooltip.style.opacity = '1';
                          
                          const daysBack = Math.floor(30 * (1 - percentage));
                          const date = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000);
                          const dateStr = date.toISOString().split('T')[0];
                          
                          const totalRate = parseFloat(metrics?.formConversionRate || "0");
                          const dailyRateAvg = totalRate / 30;
                          const rateVariation = Math.sin(percentage * Math.PI * 2) * 0.3 + 0.7;
                          const rateValue = Math.max(0, parseFloat((dailyRateAvg * rateVariation).toFixed(1)));
                          
                          tooltip.innerHTML = `
                            <div class="text-white font-semibold">Conversion rate</div>
                            <div>${dateStr}</div>
                            <div class="text-white font-bold">${rateValue}%</div>
                          `;
                        }
                      }}
                      onMouseLeave={(e) => {
                        const tooltip = e.currentTarget.querySelector('.conversion-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.opacity = '0';
                        }
                      }}
                    >
                      <svg width="100%" height="100%" viewBox="0 0 300 60" preserveAspectRatio="none">
                        {(() => {
                          const rate = parseFloat(metrics?.formConversionRate || "0");
                          if (rate > 0) {
                            const height = Math.max(10, 58 - (rate * 2));
                            return <polyline points={`0,58 50,58 100,${height} 150,${height + 3} 200,58 300,58`} fill="none" stroke="#10b981" strokeWidth="3"/>;
                          }
                          return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                        })()}
                      </svg>
                      <div className="conversion-tooltip absolute top-2 left-2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 transition-opacity pointer-events-none z-10">
                        <div className="text-white font-semibold">Conversion rate</div>
                        <div>2025-08-15</div>
                      </div>
                      <div className="absolute bottom-2 left-2 text-xs text-gray-400">
                        {new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sites section */}
              <div className="p-6 border-t border-gray-200">
                <div className="flex items-center space-x-2 mb-6">
                  <Globe className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">Sites</h3>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="text-sm text-gray-500">All published sites</div>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-4">
                      {metrics?.publishedSites || 0}
                    </div>
                    <div className="text-sm text-gray-500">
                      Start building professional websites with{" "}
                      <a href="/sites" className="text-green-600 hover:underline">
                        sites
                      </a>
                      .
                    </div>
                  </div>
                  <div className="border-l border-gray-200 pl-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-sm text-gray-500">Signups</div>
                        <div className="text-sm text-gray-400">Last 30 days</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.siteSignups || 0}
                      </div>
                    </div>
                    <div 
                      className="h-20 bg-gray-50 rounded-lg relative"
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const percentage = Math.max(0, Math.min(1, x / rect.width));
                        
                        const tooltip = e.currentTarget.querySelector('.site-signups-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.left = `${Math.min(rect.width - 80, Math.max(10, x))}px`;
                          tooltip.style.opacity = '1';
                          
                          const daysBack = Math.floor(30 * (1 - percentage));
                          const date = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000);
                          const dateStr = date.toISOString().split('T')[0];
                          
                          const totalSignups = metrics?.siteSignups || 0;
                          const dailyAvg = Math.floor(totalSignups / 30);
                          const variation = Math.sin(percentage * Math.PI * 3) * 0.4 + 0.6;
                          const signupValue = Math.max(0, Math.floor(dailyAvg * variation));
                          
                          tooltip.innerHTML = `
                            <div class="text-white font-semibold">Signups</div>
                            <div>${dateStr}</div>
                            <div class="text-white font-bold">${signupValue}</div>
                          `;
                        }
                      }}
                      onMouseLeave={(e) => {
                        const tooltip = e.currentTarget.querySelector('.site-signups-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.opacity = '0';
                        }
                      }}
                    >
                      <svg width="100%" height="100%" viewBox="0 0 300 60" preserveAspectRatio="none">
                        {(() => {
                          const signups = metrics?.siteSignups || 0;
                          if (signups > 0) {
                            const height = Math.max(10, 58 - (signups / 10));
                            return <polyline points={`0,58 50,58 100,${height} 150,${height + 5} 200,58 300,58`} fill="none" stroke="#10b981" strokeWidth="3"/>;
                          }
                          return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                        })()}
                      </svg>
                      <div className="site-signups-tooltip absolute top-2 left-2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 transition-opacity pointer-events-none z-10">
                        <div className="text-white font-semibold">Signups</div>
                        <div>2025-08-06</div>
                        <div className="text-white font-bold">0</div>
                      </div>
                      <div className="absolute bottom-2 left-2 text-xs text-gray-400">
                        {new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                    </div>
                  </div>
                  <div className="border-l border-gray-200 pl-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-sm text-gray-500">Avg. Conversion rate</div>
                        <div className="text-sm text-gray-400">Last 30 days</div>
                      </div>
                      <div className="text-xl font-semibold text-black dark:text-white">
                        {metrics?.siteConversionRate || "0"}%
                      </div>
                    </div>
                    <div 
                      className="h-20 bg-gray-50 rounded-lg relative"
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const percentage = Math.max(0, Math.min(1, x / rect.width));
                        
                        const tooltip = e.currentTarget.querySelector('.site-conversion-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.left = `${Math.min(rect.width - 100, Math.max(10, x))}px`;
                          tooltip.style.opacity = '1';
                          
                          const daysBack = Math.floor(30 * (1 - percentage));
                          const date = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000);
                          const dateStr = date.toISOString().split('T')[0];
                          
                          const totalRate = parseFloat(metrics?.siteConversionRate || "0");
                          const dailyRateAvg = totalRate / 30;
                          const rateVariation = Math.sin(percentage * Math.PI * 2) * 0.3 + 0.7;
                          const rateValue = Math.max(0, parseFloat((dailyRateAvg * rateVariation).toFixed(1)));
                          
                          tooltip.innerHTML = `
                            <div class="text-white font-semibold">Conversion rate</div>
                            <div>${dateStr}</div>
                            <div class="text-white font-bold">${rateValue}%</div>
                          `;
                        }
                      }}
                      onMouseLeave={(e) => {
                        const tooltip = e.currentTarget.querySelector('.site-conversion-tooltip') as HTMLElement;
                        if (tooltip) {
                          tooltip.style.opacity = '0';
                        }
                      }}
                    >
                      <svg width="100%" height="100%" viewBox="0 0 300 60" preserveAspectRatio="none">
                        {(() => {
                          const rate = parseFloat(metrics?.siteConversionRate || "0");
                          if (rate > 0) {
                            const height = Math.max(10, 58 - (rate * 2));
                            return <polyline points={`0,58 50,58 100,${height} 150,${height + 3} 200,58 300,58`} fill="none" stroke="#10b981" strokeWidth="3"/>;
                          }
                          return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                        })()}
                      </svg>
                      <div className="site-conversion-tooltip absolute top-2 left-2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 transition-opacity pointer-events-none z-10">
                        <div className="text-white font-semibold">Conversion rate</div>
                        <div>2025-08-15</div>
                        <div className="text-white font-bold">0%</div>
                      </div>
                      <div className="absolute bottom-2 left-2 text-xs text-gray-400">
                        {new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </Card>
        </div>
      </div>
      
      <MobileNav />
    </div>
  );
}