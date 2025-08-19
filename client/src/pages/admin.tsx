import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Settings, 
  Users, 
  Mail, 
  TrendingUp, 
  Calendar,
  Database,
  Save,
  Plus,
  Trash2,
  Edit
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { 
  DashboardMetrics, 
  SubscriberGrowth, 
  CampaignPerformance,
  Campaign,
  Subscriber
} from "@shared/schema";

const dashboardMetricsSchema = z.object({
  totalSubscribers: z.number().min(0),
  newSubscribersToday: z.number().min(0),
  newSubscribersThisMonth: z.number().min(0),
  unsubscribedThisMonth: z.number().min(0),
  activeAutomations: z.number().min(0),
  subscribersInQueue: z.number().min(0),
  completedAutomations: z.number().min(0),
  automationEmailsSent: z.number().min(0),
  automationUnsubscribed: z.number().min(0),
  activeForms: z.number().min(0),
  formSignups: z.number().min(0),
  formConversionRate: z.string(),
  publishedSites: z.number().min(0),
  siteSignups: z.number().min(0),
  siteConversionRate: z.string(),
});

const subscriberGrowthSchema = z.object({
  date: z.string(),
  count: z.number().min(0),
});

const campaignPerformanceSchema = z.object({
  period: z.string(),
  campaignCount: z.number().min(0),
  emailCount: z.number().min(0),
  sentRate: z.string(),
  openRate: z.string(),
  clickRate: z.string(),
  unsubscribeRate: z.string(),
  spamRate: z.string(),
});

type DashboardMetricsForm = z.infer<typeof dashboardMetricsSchema>;
type SubscriberGrowthForm = z.infer<typeof subscriberGrowthSchema>;
type CampaignPerformanceForm = z.infer<typeof campaignPerformanceSchema>;

export default function Admin() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("metrics");

  // Queries
  const { data: metrics, isLoading: metricsLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"]
  });

  const { data: subscriberGrowth = [], isLoading: growthLoading } = useQuery<SubscriberGrowth[]>({
    queryKey: ["/api/dashboard/subscriber-growth"]
  });

  const { data: campaignPerformance = [], isLoading: performanceLoading } = useQuery<CampaignPerformance[]>({
    queryKey: ["/api/dashboard/campaign-performance"]
  });

  const { data: campaigns = [] } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"]
  });

  const { data: subscribers = [] } = useQuery<Subscriber[]>({
    queryKey: ["/api/subscribers"]
  });

  // Forms
  const metricsForm = useForm<DashboardMetricsForm>({
    resolver: zodResolver(dashboardMetricsSchema),
    defaultValues: {
      totalSubscribers: 0,
      newSubscribersToday: 0,
      newSubscribersThisMonth: 0,
      unsubscribedThisMonth: 0,
      activeAutomations: 0,
      subscribersInQueue: 0,
      completedAutomations: 0,
      automationEmailsSent: 0,
      automationUnsubscribed: 0,
      activeForms: 0,
      formSignups: 0,
      formConversionRate: "0.00",
      publishedSites: 0,
      siteSignups: 0,
      siteConversionRate: "0.00",
    },
  });

  const growthForm = useForm<SubscriberGrowthForm>({
    resolver: zodResolver(subscriberGrowthSchema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      count: 0,
    },
  });

  const performanceForm = useForm<CampaignPerformanceForm>({
    resolver: zodResolver(campaignPerformanceSchema),
    defaultValues: {
      period: "",
      campaignCount: 0,
      emailCount: 0,
      sentRate: "0.00",
      openRate: "0.00",
      clickRate: "0.00",
      unsubscribeRate: "0.00",
      spamRate: "0.00",
    },
  });

  // Update form when data loads
  useEffect(() => {
    if (metrics && !metricsLoading) {
      metricsForm.reset({
        totalSubscribers: metrics.totalSubscribers || 0,
        newSubscribersToday: metrics.newSubscribersToday || 0,
        newSubscribersThisMonth: metrics.newSubscribersThisMonth || 0,
        unsubscribedThisMonth: metrics.unsubscribedThisMonth || 0,
        activeAutomations: metrics.activeAutomations || 0,
        subscribersInQueue: metrics.subscribersInQueue || 0,
        completedAutomations: metrics.completedAutomations || 0,
        automationEmailsSent: metrics.automationEmailsSent || 0,
        automationUnsubscribed: metrics.automationUnsubscribed || 0,
        activeForms: metrics.activeForms || 0,
        formSignups: metrics.formSignups || 0,
        formConversionRate: metrics.formConversionRate?.toString() || "0.00",
        publishedSites: metrics.publishedSites || 0,
        siteSignups: metrics.siteSignups || 0,
        siteConversionRate: metrics.siteConversionRate?.toString() || "0.00",
      });
    }
  }, [metrics, metricsLoading, metricsForm]);

  // Mutations
  const updateMetricsMutation = useMutation({
    mutationFn: async (data: DashboardMetricsForm) => {
      return await apiRequest("PUT", "/api/dashboard/metrics", {
        ...data,
        formConversionRate: parseFloat(data.formConversionRate),
        siteConversionRate: parseFloat(data.siteConversionRate),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/metrics"] });
      toast({
        title: "Metrics updated",
        description: "Dashboard metrics have been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update dashboard metrics.",
        variant: "destructive",
      });
    },
  });

  const addGrowthMutation = useMutation({
    mutationFn: async (data: SubscriberGrowthForm) => {
      return await apiRequest("POST", "/api/dashboard/subscriber-growth", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/subscriber-growth"] });
      growthForm.reset({
        date: new Date().toISOString().split('T')[0],
        count: 0,
      });
      toast({
        title: "Growth data added",
        description: "Subscriber growth entry has been added successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add subscriber growth data.",
        variant: "destructive",
      });
    },
  });

  const createCampaignMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/campaigns", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign created",
        description: "Campaign has been created successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create campaign.",
        variant: "destructive",
      });
    },
  });

  const deleteCampaignMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/campaigns/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign deleted",
        description: "Campaign has been deleted successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete campaign.",
        variant: "destructive",
      });
    },
  });

  const updatePerformanceMutation = useMutation({
    mutationFn: async (data: CampaignPerformanceForm) => {
      return await apiRequest("PUT", "/api/dashboard/campaign-performance", {
        ...data,
        sentRate: parseFloat(data.sentRate),
        openRate: parseFloat(data.openRate),
        clickRate: parseFloat(data.clickRate),
        unsubscribeRate: parseFloat(data.unsubscribeRate),
        spamRate: parseFloat(data.spamRate),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/campaign-performance"] });
      performanceForm.reset({
        period: "",
        campaignCount: 0,
        emailCount: 0,
        sentRate: "0.00",
        openRate: "0.00",
        clickRate: "0.00",
        unsubscribeRate: "0.00",
        spamRate: "0.00",
      });
      toast({
        title: "Performance data updated",
        description: "Campaign performance has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update campaign performance.",
        variant: "destructive",
      });
    },
  });

  const deleteSubscriberMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/subscribers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/subscribers"] });
      toast({
        title: "Subscriber deleted",
        description: "Subscriber has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete subscriber.",
        variant: "destructive",
      });
    },
  });

  const onMetricsSubmit = (data: DashboardMetricsForm) => {
    updateMetricsMutation.mutate(data);
  };

  const onGrowthSubmit = (data: SubscriberGrowthForm) => {
    addGrowthMutation.mutate(data);
  };

  const onPerformanceSubmit = (data: CampaignPerformanceForm) => {
    const formattedData = {
      ...data,
      sentRate: data.sentRate.toString(),
      openRate: data.openRate.toString(),
      clickRate: data.clickRate.toString(),
      unsubscribeRate: data.unsubscribeRate.toString(),
      spamRate: data.spamRate.toString(),
    };
    updatePerformanceMutation.mutate(formattedData);
  };

  if (metricsLoading) {
    return (
      <div className="min-h-screen max-h-screen flex bg-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-y-auto">
          <Header title="Admin Panel" />
          <main className="flex-1 p-6 bg-gray-50">
            <div className="space-y-4">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-32 w-full" />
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
        <Header title="Admin Panel" />
        
        <main className="flex-1 p-6 bg-gray-50">
          
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Settings className="w-8 h-8 text-yellow-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                <p className="text-gray-600">Manage all dashboard statistics and application data</p>
              </div>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Database className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-yellow-900">Admin Access</h3>
                  <p className="text-sm text-yellow-700 mt-1">
                    You have full administrative access to edit all dashboard metrics, campaign data, and subscriber information. 
                    Changes will be reflected immediately across the application.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:grid-cols-5">
              <TabsTrigger value="metrics" className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Metrics</span>
              </TabsTrigger>
              <TabsTrigger value="growth" className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Growth</span>
              </TabsTrigger>
              <TabsTrigger value="performance" className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">Performance</span>
              </TabsTrigger>
              <TabsTrigger value="campaigns" className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Campaigns</span>
              </TabsTrigger>
              <TabsTrigger value="subscribers" className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Subscribers</span>
              </TabsTrigger>
            </TabsList>

            {/* Dashboard Metrics Tab */}
            <TabsContent value="metrics">
              <Card>
                <CardHeader>
                  <CardTitle>Dashboard Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={metricsForm.handleSubmit(onMetricsSubmit)} className="space-y-6">
                    
                    {/* Subscriber Metrics */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscriber Metrics</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <Label htmlFor="totalSubscribers">Total Subscribers</Label>
                          <Input
                            id="totalSubscribers"
                            type="number"
                            {...metricsForm.register("totalSubscribers", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="newSubscribersToday">New Today</Label>
                          <Input
                            id="newSubscribersToday"
                            type="number"
                            {...metricsForm.register("newSubscribersToday", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="newSubscribersThisMonth">New This Month</Label>
                          <Input
                            id="newSubscribersThisMonth"
                            type="number"
                            {...metricsForm.register("newSubscribersThisMonth", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="unsubscribedThisMonth">Unsubscribed This Month</Label>
                          <Input
                            id="unsubscribedThisMonth"
                            type="number"
                            {...metricsForm.register("unsubscribedThisMonth", { valueAsNumber: true })}
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Automation Metrics */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Automation Metrics</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="activeAutomations">Active Automations</Label>
                          <Input
                            id="activeAutomations"
                            type="number"
                            {...metricsForm.register("activeAutomations", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="subscribersInQueue">Subscribers in Queue</Label>
                          <Input
                            id="subscribersInQueue"
                            type="number"
                            {...metricsForm.register("subscribersInQueue", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="completedAutomations">Completed Automations</Label>
                          <Input
                            id="completedAutomations"
                            type="number"
                            {...metricsForm.register("completedAutomations", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="automationEmailsSent">Automation Emails Sent</Label>
                          <Input
                            id="automationEmailsSent"
                            type="number"
                            {...metricsForm.register("automationEmailsSent", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="automationUnsubscribed">Automation Unsubscribed</Label>
                          <Input
                            id="automationUnsubscribed"
                            type="number"
                            {...metricsForm.register("automationUnsubscribed", { valueAsNumber: true })}
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Forms and Sites Metrics */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Forms & Sites Metrics</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="activeForms">Active Forms</Label>
                          <Input
                            id="activeForms"
                            type="number"
                            {...metricsForm.register("activeForms", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="formSignups">Form Signups</Label>
                          <Input
                            id="formSignups"
                            type="number"
                            {...metricsForm.register("formSignups", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="formConversionRate">Form Conversion Rate (%)</Label>
                          <Input
                            id="formConversionRate"
                            type="number"
                            step="0.01"
                            {...metricsForm.register("formConversionRate")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="publishedSites">Published Sites</Label>
                          <Input
                            id="publishedSites"
                            type="number"
                            {...metricsForm.register("publishedSites", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="siteSignups">Site Signups</Label>
                          <Input
                            id="siteSignups"
                            type="number"
                            {...metricsForm.register("siteSignups", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="siteConversionRate">Site Conversion Rate (%)</Label>
                          <Input
                            id="siteConversionRate"
                            type="number"
                            step="0.01"
                            {...metricsForm.register("siteConversionRate")}
                          />
                        </div>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="bg-brand text-white hover:bg-brand-dark"
                      disabled={updateMetricsMutation.isPending}
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Metrics
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Subscriber Growth Tab */}
            <TabsContent value="growth">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Add Subscriber Growth Entry</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={growthForm.handleSubmit(onGrowthSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="date">Date</Label>
                          <Input
                            id="date"
                            type="date"
                            {...growthForm.register("date")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="count">Subscriber Count</Label>
                          <Input
                            id="count"
                            type="number"
                            {...growthForm.register("count", { valueAsNumber: true })}
                          />
                        </div>
                      </div>
                      <Button 
                        type="submit" 
                        className="bg-brand text-white hover:bg-brand-dark"
                        disabled={addGrowthMutation.isPending}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Growth Entry
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Existing Growth Data</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {growthLoading ? (
                      <div className="space-y-2">
                        {[1, 2, 3].map(i => <Skeleton key={i} className="h-8 w-full" />)}
                      </div>
                    ) : subscriberGrowth.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No growth data available</p>
                    ) : (
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {subscriberGrowth.map((entry) => (
                          <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <Calendar className="w-4 h-4 text-gray-500" />
                              <span className="font-medium">{entry.date}</span>
                            </div>
                            <Badge variant="outline">{entry.count} subscribers</Badge>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Campaign Performance Tab */}
            <TabsContent value="performance">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Update Campaign Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={performanceForm.handleSubmit(onPerformanceSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="period">Period</Label>
                          <Input
                            id="period"
                            placeholder="e.g., March, April, 2024"
                            {...performanceForm.register("period")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="campaignCount">Campaign Count</Label>
                          <Input
                            id="campaignCount"
                            type="number"
                            {...performanceForm.register("campaignCount", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="emailCount">Email Count</Label>
                          <Input
                            id="emailCount"
                            type="number"
                            {...performanceForm.register("emailCount", { valueAsNumber: true })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="sentRate">Sent Rate (%)</Label>
                          <Input
                            id="sentRate"
                            type="number"
                            step="0.01"
                            {...performanceForm.register("sentRate")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="openRate">Open Rate (%)</Label>
                          <Input
                            id="openRate"
                            type="number"
                            step="0.01"
                            {...performanceForm.register("openRate")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="clickRate">Click Rate (%)</Label>
                          <Input
                            id="clickRate"
                            type="number"
                            step="0.01"
                            {...performanceForm.register("clickRate")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="unsubscribeRate">Unsubscribe Rate (%)</Label>
                          <Input
                            id="unsubscribeRate"
                            type="number"
                            step="0.01"
                            {...performanceForm.register("unsubscribeRate")}
                          />
                        </div>
                        <div>
                          <Label htmlFor="spamRate">Spam Rate (%)</Label>
                          <Input
                            id="spamRate"
                            type="number"
                            step="0.01"
                            {...performanceForm.register("spamRate")}
                          />
                        </div>
                      </div>
                      <Button 
                        type="submit" 
                        className="bg-brand text-white hover:bg-brand-dark"
                        disabled={updatePerformanceMutation.isPending}
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Update Performance
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Existing Performance Data</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {performanceLoading ? (
                      <div className="space-y-2">
                        {[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                      </div>
                    ) : campaignPerformance.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No performance data available</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left p-2">Period</th>
                              <th className="text-left p-2">Campaigns</th>
                              <th className="text-left p-2">Emails</th>
                              <th className="text-left p-2">Sent %</th>
                              <th className="text-left p-2">Open %</th>
                              <th className="text-left p-2">Click %</th>
                            </tr>
                          </thead>
                          <tbody>
                            {campaignPerformance.map((perf) => (
                              <tr key={perf.id} className="border-b">
                                <td className="p-2 font-medium">{perf.period}</td>
                                <td className="p-2">{perf.campaignCount}</td>
                                <td className="p-2">{perf.emailCount}</td>
                                <td className="p-2">{perf.sentRate}%</td>
                                <td className="p-2">{perf.openRate}%</td>
                                <td className="p-2">{perf.clickRate}%</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Campaigns Management Tab */}
            <TabsContent value="campaigns">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Create New Campaign</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target as HTMLFormElement);
                      const sentAtValue = formData.get('sentAt') as string;
                      
                      const newCampaign = {
                        title: formData.get('title') as string,
                        subject: formData.get('subject') as string,
                        content: formData.get('content') as string,
                        type: formData.get('type') as string,
                        status: formData.get('status') as string,
                        imageUrl: (formData.get('imageUrl') as string) || null,
                        recipientCount: parseInt(formData.get('recipientCount') as string) || 0,
                        deliveredCount: parseInt(formData.get('deliveredCount') as string) || 0,
                        openedCount: parseInt(formData.get('openedCount') as string) || 0,
                        clickedCount: parseInt(formData.get('clickedCount') as string) || 0,
                        unsubscribedCount: parseInt(formData.get('unsubscribedCount') as string) || 0,
                        spamCount: parseInt(formData.get('spamCount') as string) || 0,
                        sentAt: sentAtValue ? new Date(sentAtValue).toISOString() : null,
                      };
                      createCampaignMutation.mutate(newCampaign);
                      // Reset form
                      (e.target as HTMLFormElement).reset();
                    }} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="title">Campaign Title</Label>
                          <Input id="title" name="title" required />
                        </div>
                        <div>
                          <Label htmlFor="subject">Email Subject</Label>
                          <Input id="subject" name="subject" required />
                        </div>
                        <div>
                          <Label htmlFor="type">Type</Label>
                          <select name="type" className="w-full p-2 border rounded" required>
                            <option value="regular">Regular</option>
                            <option value="promotional">Promotional</option>
                            <option value="automated">Automated</option>
                          </select>
                        </div>
                        <div>
                          <Label htmlFor="status">Status</Label>
                          <select name="status" className="w-full p-2 border rounded" required>
                            <option value="draft">Draft</option>
                            <option value="scheduled">Scheduled</option>
                            <option value="sent">Sent</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <Label htmlFor="content">Email Content</Label>
                          <textarea name="content" className="w-full p-2 border rounded h-24" required />
                        </div>
                        <div>
                          <Label htmlFor="imageUrl">Image URL (optional)</Label>
                          <Input id="imageUrl" name="imageUrl" type="url" />
                        </div>
                        <div>
                          <Label htmlFor="recipientCount">Recipient Count</Label>
                          <Input id="recipientCount" name="recipientCount" type="number" defaultValue="0" />
                        </div>
                        <div>
                          <Label htmlFor="deliveredCount">Delivered Count</Label>
                          <Input id="deliveredCount" name="deliveredCount" type="number" defaultValue="0" />
                        </div>
                        <div>
                          <Label htmlFor="openedCount">Opened Count</Label>
                          <Input id="openedCount" name="openedCount" type="number" defaultValue="0" />
                        </div>
                        <div>
                          <Label htmlFor="clickedCount">Clicked Count</Label>
                          <Input id="clickedCount" name="clickedCount" type="number" defaultValue="0" />
                        </div>
                        <div>
                          <Label htmlFor="sentAt">Sent At (if sent)</Label>
                          <Input id="sentAt" name="sentAt" type="datetime-local" />
                        </div>
                      </div>
                      <Button 
                        type="submit" 
                        className="bg-brand text-white hover:bg-brand-dark"
                        disabled={createCampaignMutation.isPending}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        {createCampaignMutation.isPending ? "Creating..." : "Create Campaign"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Existing Campaigns</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {campaigns.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">No campaigns available</p>
                    ) : (
                      <div className="space-y-4">
                        {campaigns.map((campaign) => (
                          <div key={campaign.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-4">
                              <img 
                                src={campaign.imageUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=40"} 
                                alt={campaign.title} 
                                className="w-15 h-10 object-cover rounded" 
                              />
                              <div>
                                <h4 className="font-medium">{campaign.title}</h4>
                                <p className="text-sm text-gray-600">{campaign.subject}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Badge className={campaign.status === 'sent' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                                    {campaign.status}
                                  </Badge>
                                  <span className="text-xs text-gray-500">
                                    {campaign.recipientCount || 0} recipients
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button variant="outline" size="sm">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => deleteCampaignMutation.mutate(campaign.id)}
                                disabled={deleteCampaignMutation.isPending}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
              </div>
            </TabsContent>

            {/* Subscribers Management Tab */}
            <TabsContent value="subscribers">
              <Card>
                <CardHeader>
                  <CardTitle>Subscriber Management</CardTitle>
                </CardHeader>
                <CardContent>
                  {subscribers.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No subscribers available</p>
                  ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {subscribers.slice(0, 50).map((subscriber) => (
                        <div key={subscriber.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center font-medium text-sm">
                              {subscriber.firstName 
                                ? subscriber.firstName.charAt(0).toUpperCase()
                                : subscriber.email.charAt(0).toUpperCase()
                              }
                            </div>
                            <div>
                              <h4 className="font-medium">
                                {subscriber.firstName || subscriber.lastName 
                                  ? `${subscriber.firstName || ""} ${subscriber.lastName || ""}`.trim()
                                  : "Unknown Name"
                                }
                              </h4>
                              <p className="text-sm text-gray-600">{subscriber.email}</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge className={subscriber.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                  {subscriber.status}
                                </Badge>
                                <span className="text-xs text-gray-500">
                                  {subscriber.subscribedAt ? new Date(subscriber.subscribedAt).toLocaleDateString() : 'Unknown date'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => deleteSubscriberMutation.mutate(subscriber.id)}
                              disabled={deleteSubscriberMutation.isPending}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      {subscribers.length > 50 && (
                        <p className="text-sm text-gray-500 text-center py-2">
                          Showing first 50 of {subscribers.length} subscribers
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

        </main>
      </div>

      <MobileNav />
    </div>
  );
}
