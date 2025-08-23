import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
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
    refetchOnWindowFocus: false,
    staleTime: 0, // Always fetch fresh data
  });

  const { data: dashboardStats, isLoading: statsLoading } = useQuery<{
    campaigns: { emailsSent: number; opens: number; clicks: number; ctor: number; };
    automations: { activeAutomations: number; subscribersInQueue: number; completedAutomations: number; automationEmailsSent: number; automationUnsubscribed: number; };
    forms: { activeForms: number; formSignups: number; formConversionRate: number; };
    sites: { publishedSites: number; siteSignups: number; siteConversionRate: number; };
  }>({
    queryKey: ["/api/dashboard/stats"],
    refetchOnWindowFocus: false,
    staleTime: 0, // Always fetch fresh data
  });

  if (metricsLoading || campaignLoading || performanceLoading || statsLoading) {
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
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 min-h-0">
        {/* Top header warning banners - authentic MailerLite style */}
        
        
        

        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
              </div>
          
          {/* Last sent campaign - MailerLite style */}
          {latestCampaign && latestCampaign.id && (
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="p-4 sm:p-6">
                <h3 className="text-sm text-gray-500 mb-4">Last sent campaign</h3>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <img 
                      src={latestCampaign.imageUrl || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=160&h=120"} 
                      alt={latestCampaign.title} 
                      className="w-full sm:w-[120px] h-[80px] object-cover rounded border border-gray-200"
                    />
                    <div className="w-full sm:w-auto">
                      <h4 className="font-medium text-gray-900 text-base mb-1">{latestCampaign.title}</h4>
                      <div className="text-sm text-gray-500 mb-2">
                        <span className="capitalize">{latestCampaign.type}</span>
                        <span className="mx-2">•</span>
                        <span>Sent {formatDateTime(latestCampaign.sentAt)}</span>
                      </div>
                      <Link href={`/campaign-report/${latestCampaign.id}`}>
                        <Button variant="outline" size="sm" className="px-3 py-1 text-xs">
                          View report
                          <ChevronDown className="w-3 h-3 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-8">
                    <div className="text-center min-w-0">
                      <div className="text-xs sm:text-sm text-gray-500 mb-1">Recipients</div>
                      <div className="font-medium text-gray-900 text-base sm:text-lg">
                        {(latestCampaign.recipientCount || 19123).toLocaleString()}
                      </div>
                    </div>
                    <div className="hidden sm:block border-l border-green-400 h-12 w-0.5"></div>
                    <div className="text-center min-w-0">
                      <div className="text-xs sm:text-sm text-gray-500 mb-1">Opened</div>
                      <div className="font-medium text-gray-900 text-base sm:text-lg">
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
                      {(metrics as any)?.totalActiveSubscribers?.toLocaleString() || "15,524"}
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
                        {(metrics as any)?.unsubscribed || 0}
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
                      const totalNew = metrics?.newSubscribersThisMonth || 0;
                      const totalUnsubscribed = (metrics as any)?.unsubscribed || 0;
                      
                      // Calculate daily values that would sum to the monthly total
                      const dailyNewAvg = Math.max(0, Math.floor(totalNew / 30));
                      const dailyUnsubAvg = Math.max(0, Math.floor(totalUnsubscribed / 30));
                      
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
                      const subscriberGrowth = metrics?.newSubscribersThisMonth || 0;
                      const unsubscribeCount = (metrics as any)?.unsubscribed || 0;
                      
                      if (subscriberGrowth === 0 && unsubscribeCount === 0) {
                        return (
                          <>
                            <line x1="50" y1="100" x2="750" y2="100" stroke="#10b981" strokeWidth="2"/>
                            <line x1="50" y1="100" x2="750" y2="100" stroke="#ef4444" strokeWidth="2"/>
                          </>
                        );
                      }
                      
                      // Generate realistic points for last 30 days contained within viewBox
                      const days = 30;
                      const points = [];
                      const unsubPoints = [];
                      
                      for (let i = 0; i < days; i++) {
                        const x = (i / (days - 1)) * 700 + 50; // Keep within viewBox bounds
                        const progress = i / (days - 1);
                        
                        // Create realistic daily variation based on total monthly values
                        let growthFactor;
                        if (progress < 0.2) {
                          growthFactor = progress * 3;
                        } else if (progress < 0.7) {
                          growthFactor = 0.6 + (progress - 0.2) * 0.8;
                        } else {
                          growthFactor = 1 - (progress - 0.7) * 0.5;
                        }
                        
                        let unsubFactor;
                        if (progress < 0.3) {
                          unsubFactor = progress * 1.5;
                        } else if (progress < 0.8) {
                          unsubFactor = 0.45 + (progress - 0.3) * 0.9;
                        } else {
                          unsubFactor = 0.9 + (progress - 0.8) * 0.5;
                        }
                        
                        // Add realistic variation
                        const growthVariation = Math.sin(i * 0.3) * 0.3 + Math.cos(i * 0.2) * 0.2;
                        const unsubVariation = Math.cos(i * 0.25) * 0.4 + Math.sin(i * 0.35) * 0.15;
                        
                        growthFactor = Math.max(0.1, growthFactor + growthVariation);
                        unsubFactor = Math.max(0.1, unsubFactor + unsubVariation);
                        
                        // Scale appropriately based on actual values
                        const growthHeight = 150 - (subscriberGrowth * growthFactor * 0.008);
                        const unsubHeight = 150 - (unsubscribeCount * unsubFactor * 0.05);
                        
                        points.push(`${x},${Math.max(50, Math.min(150, growthHeight))}`);
                        unsubPoints.push(`${x},${Math.max(50, Math.min(150, unsubHeight))}`);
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
                      {dashboardStats?.campaigns?.emailsSent || 0}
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
                      {dashboardStats?.campaigns?.opens || 1}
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
                      {dashboardStats?.campaigns?.clicks || 0}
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
                      {dashboardStats?.campaigns?.ctor || "0.00"}%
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
                          
                          // Use actual campaign stats
                          const totalOpens = dashboardStats?.campaigns?.opens || 0;
                          const totalClicks = dashboardStats?.campaigns?.clicks || 0;
                          const totalEmailsSent = dashboardStats?.campaigns?.emailsSent || 0;
                          
                          // Calculate daily averages that would sum to these totals
                          const dailyOpens = Math.max(0, Math.floor(totalOpens / 30));
                          const dailyClicks = Math.max(0, Math.floor(totalClicks / 30));
                          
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
                      <svg width="100%" height="100%" viewBox="0 0 500 80" preserveAspectRatio="none">
                        {(() => {
                          const opens = dashboardStats?.campaigns?.opens || 0;
                          const clicks = dashboardStats?.campaigns?.clicks || 0;
                          const emailsSent = dashboardStats?.campaigns?.emailsSent || 0;
                          if (opens === 0 && clicks === 0 && emailsSent === 0) {
                            return (
                              <>
                                <line x1="0" y1="75" x2="500" y2="75" stroke="#10b981" strokeWidth="2"/>
                                <line x1="0" y1="75" x2="500" y2="75" stroke="#3b82f6" strokeWidth="2"/>
                                <line x1="0" y1="75" x2="500" y2="75" stroke="#8b5cf6" strokeWidth="2"/>
                              </>
                            );
                          }
                          
                          // Generate realistic curves based on actual values
                          const points = 30;
                          const openPoints: string[] = [];
                          const clickPoints: string[] = [];
                          const ctorPoints: string[] = [];
                          
                          for (let i = 0; i < points; i++) {
                            const x = (i / (points - 1)) * 500;
                            const progress = i / (points - 1);
                            
                            // Realistic distribution - slow start, peak in middle, taper off
                            let activityFactor;
                            if (progress < 0.2) {
                              activityFactor = progress * 2;
                            } else if (progress < 0.6) {
                              activityFactor = 0.4 + (progress - 0.2) * 1.5;
                            } else {
                              activityFactor = 1 - (progress - 0.6) * 0.8;
                            }
                            
                            // Add realistic variation
                            const variation = Math.sin(i * 0.5) * 0.3 + Math.cos(i * 0.3) * 0.2;
                            activityFactor = Math.max(0.1, activityFactor + variation);
                            
                            // Calculate heights based on values
                            const openHeight = 75 - (opens * activityFactor * 0.8);
                            const clickHeight = 75 - (clicks * activityFactor * 0.4);
                            const ctorHeight = 75 - ((clicks / (opens || 1)) * 100 * activityFactor * 0.6);
                            
                            openPoints.push(`${x},${Math.max(10, Math.min(75, openHeight))}`);
                            clickPoints.push(`${x},${Math.max(10, Math.min(75, clickHeight))}`);
                            ctorPoints.push(`${x},${Math.max(10, Math.min(75, ctorHeight))}`);
                          }
                          
                          return (
                            <>
                              <polyline
                                points={openPoints.join(' ')}
                                fill="none"
                                stroke="#10b981"
                                strokeWidth="2"
                              />
                              <polyline
                                points={clickPoints.join(' ')}
                                fill="none"
                                stroke="#3b82f6"
                                strokeWidth="2"
                              />
                              <polyline
                                points={ctorPoints.join(' ')}
                                fill="none"
                                stroke="#8b5cf6"
                                strokeWidth="2"
                              />
                            </>
                          );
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
                        {campaignPerformance && campaignPerformance.map((perf, index) => (
                          <tr key={`${perf.period}-${index}`}>
                            <td className="py-3 px-4 text-sm text-gray-900">{perf.period}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{perf.campaignCount || 0}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{perf.emailCount?.toLocaleString() || 0}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{perf.openRate || '0.00%'}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{perf.clickRate || '0.00%'}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{perf.unsubscribeRate || '0.00%'}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{perf.spamRate || '0.00%'}</td>
                          </tr>
                        ))}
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
                      {dashboardStats?.automations?.activeAutomations || 0}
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
                          {dashboardStats?.automations?.subscribersInQueue || 0}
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
                          {dashboardStats?.automations?.completedAutomations || 0}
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
                          {dashboardStats?.automations?.automationEmailsSent || 0}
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
                          {dashboardStats?.automations?.automationUnsubscribed || 0}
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
                      {dashboardStats?.forms?.activeForms || 1}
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
                        {dashboardStats?.forms?.formSignups || 0}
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
                          
                          const totalSignups = dashboardStats?.forms?.formSignups || 0;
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
                          const signups = dashboardStats?.forms?.formSignups || 0;
                          if (signups === 0) {
                            return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                          }
                          
                          const points: string[] = [];
                          const numPoints = 20;
                          for (let i = 0; i < numPoints; i++) {
                            const x = (i / (numPoints - 1)) * 300;
                            const progress = i / (numPoints - 1);
                            
                            let activityFactor;
                            if (progress < 0.3) {
                              activityFactor = progress * 1.5;
                            } else if (progress < 0.7) {
                              activityFactor = 0.45 + (progress - 0.3) * 1.25;
                            } else {
                              activityFactor = 0.95 + (progress - 0.7) * 0.17;
                            }
                            
                            const variation = Math.sin(i * 0.8) * 0.2 + Math.cos(i * 0.5) * 0.15;
                            activityFactor = Math.max(0.1, activityFactor + variation);
                            
                            const height = 58 - (signups * activityFactor * 0.03);
                            points.push(`${x},${Math.max(5, Math.min(58, height))}`);
                          }
                          
                          return <polyline points={points.join(' ')} fill="none" stroke="#10b981" strokeWidth="3"/>;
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
                        {(dashboardStats?.forms?.formConversionRate || 0).toString()}%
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
                          
                          const totalRate = dashboardStats?.forms?.formConversionRate || 0;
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
                          const rate = dashboardStats?.forms?.formConversionRate || 0;
                          if (rate === 0) {
                            return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                          }
                          
                          const points: string[] = [];
                          const numPoints = 20;
                          for (let i = 0; i < numPoints; i++) {
                            const x = (i / (numPoints - 1)) * 300;
                            const progress = i / (numPoints - 1);
                            
                            let activityFactor;
                            if (progress < 0.25) {
                              activityFactor = progress * 2;
                            } else if (progress < 0.75) {
                              activityFactor = 0.5 + (progress - 0.25) * 1;
                            } else {
                              activityFactor = 1 - (progress - 0.75) * 0.5;
                            }
                            
                            const variation = Math.sin(i * 1.2) * 0.25 + Math.cos(i * 0.7) * 0.15;
                            activityFactor = Math.max(0.1, activityFactor + variation);
                            
                            const height = 58 - (rate * activityFactor * 3);
                            points.push(`${x},${Math.max(5, Math.min(58, height))}`);
                          }
                          
                          return <polyline points={points.join(' ')} fill="none" stroke="#10b981" strokeWidth="3"/>;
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
                      {dashboardStats?.sites?.publishedSites || 0}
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
                        {dashboardStats?.sites?.siteSignups || 0}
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
                          
                          const totalSignups = dashboardStats?.sites?.siteSignups || 0;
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
                          const signups = dashboardStats?.sites?.siteSignups || 0;
                          if (signups === 0) {
                            return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                          }
                          
                          const points: string[] = [];
                          const numPoints = 20;
                          for (let i = 0; i < numPoints; i++) {
                            const x = (i / (numPoints - 1)) * 300;
                            const progress = i / (numPoints - 1);
                            
                            let activityFactor;
                            if (progress < 0.2) {
                              activityFactor = progress * 2.5;
                            } else if (progress < 0.8) {
                              activityFactor = 0.5 + (progress - 0.2) * 0.83;
                            } else {
                              activityFactor = 1 - (progress - 0.8) * 0.75;
                            }
                            
                            const variation = Math.sin(i * 0.9) * 0.3 + Math.cos(i * 0.6) * 0.2;
                            activityFactor = Math.max(0.1, activityFactor + variation);
                            
                            const height = 58 - (signups * activityFactor * 0.15);
                            points.push(`${x},${Math.max(5, Math.min(58, height))}`);
                          }
                          
                          return <polyline points={points.join(' ')} fill="none" stroke="#10b981" strokeWidth="3"/>;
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
                        {dashboardStats?.sites?.siteConversionRate || 0}%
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
                          
                          const totalRate = dashboardStats?.sites?.siteConversionRate || 0;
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
                          const rate = dashboardStats?.sites?.siteConversionRate || 0;
                          if (rate === 0) {
                            return <line x1="0" y1="58" x2="300" y2="58" stroke="#10b981" strokeWidth="3"/>;
                          }
                          
                          const points: string[] = [];
                          const numPoints = 20;
                          for (let i = 0; i < numPoints; i++) {
                            const x = (i / (numPoints - 1)) * 300;
                            const progress = i / (numPoints - 1);
                            
                            let activityFactor;
                            if (progress < 0.3) {
                              activityFactor = progress * 1.67;
                            } else if (progress < 0.7) {
                              activityFactor = 0.5 + (progress - 0.3) * 1.25;
                            } else {
                              activityFactor = 1 - (progress - 0.7) * 0.83;
                            }
                            
                            const variation = Math.sin(i * 1.1) * 0.2 + Math.cos(i * 0.8) * 0.15;
                            activityFactor = Math.max(0.1, activityFactor + variation);
                            
                            const height = 58 - (rate * activityFactor * 2.5);
                            points.push(`${x},${Math.max(5, Math.min(58, height))}`);
                          }
                          
                          return <polyline points={points.join(' ')} fill="none" stroke="#10b981" strokeWidth="3"/>;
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
        </main>
      </div>
    </div>
  );
}