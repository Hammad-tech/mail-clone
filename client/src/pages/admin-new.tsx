import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { Plus, Save, Edit2, Trash2 } from "lucide-react";

type AdminConfig = {
  header: {
    companyName: string;
    contactName: string;
    contactEmail: string;
  };
  dashboard: {
    totalActiveSubscribers: number;
    newSubscribersToday: number;
    newSubscribersMonth: number;
    unsubscribed: number;
    emailsSent: number;
    opens: number;
    clicks: number;
    ctor: number;
  };
  automations?: {
    activeAutomations: number;
    subscribersInQueue: number;
    completedAutomations: number;
    automationEmailsSent: number;
    automationUnsubscribed: number;
  };
  forms?: {
    activeForms: number;
    formSignups: number;
    formConversionRate: number;
  };
  sites?: {
    publishedSites: number;
    siteSignups: number;
    siteConversionRate: number;
  };
  campaignPerformance?: Array<{
    month: string;
    campaigns: number;
    emailsSent: number;
    opened: number;
    clicked: number;
    unsubscribed: number;
    spam: number;
  }>;
};

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("header");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch admin configuration
  const { data: config, isLoading: configLoading } = useQuery<AdminConfig>({
    queryKey: ['/api/admin/config'],
  });

  // Update admin configuration
  const updateConfigMutation = useMutation({
    mutationFn: (data: AdminConfig) => {
      return fetch('/api/admin/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },
    onSuccess: () => {
      toast({ title: 'Configuration updated successfully!' });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/config'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/header-config'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/metrics'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/campaign-performance'] });
    },
  });

  const handleConfigUpdate = (section: string, formData: FormData) => {
    if (!config) return;

    let updatedConfig = { ...config };

    if (section === 'header') {
      updatedConfig.header = {
        companyName: formData.get('companyName') as string,
        contactName: formData.get('contactName') as string,
        contactEmail: formData.get('contactEmail') as string,
      };
    } else if (section === 'dashboard') {
      updatedConfig.dashboard = {
        totalActiveSubscribers: parseInt(formData.get('totalActiveSubscribers') as string),
        newSubscribersToday: parseInt(formData.get('newSubscribersToday') as string),
        newSubscribersMonth: parseInt(formData.get('newSubscribersMonth') as string),
        unsubscribed: parseInt(formData.get('unsubscribed') as string),
        emailsSent: parseInt(formData.get('emailsSent') as string),
        opens: parseInt(formData.get('opens') as string),
        clicks: parseInt(formData.get('clicks') as string),
        ctor: parseFloat(formData.get('ctor') as string),
      };
    } else if (section === 'automations') {
      updatedConfig.automations = {
        activeAutomations: parseInt(formData.get('activeAutomations') as string),
        subscribersInQueue: parseInt(formData.get('subscribersInQueue') as string),
        completedAutomations: parseInt(formData.get('completedAutomations') as string),
        automationEmailsSent: parseInt(formData.get('automationEmailsSent') as string),
        automationUnsubscribed: parseInt(formData.get('automationUnsubscribed') as string),
      };
    } else if (section === 'forms') {
      updatedConfig.forms = {
        activeForms: parseInt(formData.get('activeForms') as string),
        formSignups: parseInt(formData.get('formSignups') as string),
        formConversionRate: parseFloat(formData.get('formConversionRate') as string),
      };
    } else if (section === 'sites') {
      updatedConfig.sites = {
        publishedSites: parseInt(formData.get('publishedSites') as string),
        siteSignups: parseInt(formData.get('siteSignups') as string),
        siteConversionRate: parseFloat(formData.get('siteConversionRate') as string),
      };
    }

    updateConfigMutation.mutate(updatedConfig);
  };

  if (configLoading) {
    return (
      <div className="min-h-screen flex bg-gray-50">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Header />
          <div className="p-6">
            <div className="text-center">Loading admin configuration...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="min-h-screen flex bg-gray-50">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Header />
          <div className="p-6">
            <div className="text-center text-red-600">Failed to load admin configuration</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 min-h-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Panel</h1>
                <p className="text-gray-600">Manage all platform settings and content</p>
              </div>

            <div className="bg-white rounded-lg shadow">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="border-b border-gray-200 px-6">
                  <TabsList className="bg-transparent p-0 h-auto border-0">
                    <TabsTrigger 
                      value="header" 
                      className="px-6 py-4 text-base font-medium border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 data-[state=active]:text-green-600 text-gray-600 hover:text-gray-900 rounded-none"
                    >
                      Header Config
                    </TabsTrigger>
                    <TabsTrigger 
                      value="dashboard" 
                      className="px-6 py-4 text-base font-medium border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 data-[state=active]:text-green-600 text-gray-600 hover:text-gray-900 rounded-none"
                    >
                      Dashboard Metrics
                    </TabsTrigger>
                    <TabsTrigger 
                      value="automations" 
                      className="px-6 py-4 text-base font-medium border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 data-[state=active]:text-green-600 text-gray-600 hover:text-gray-900 rounded-none"
                    >
                      Automations
                    </TabsTrigger>
                    <TabsTrigger 
                      value="forms" 
                      className="px-6 py-4 text-base font-medium border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 data-[state=active]:text-green-600 text-gray-600 hover:text-gray-900 rounded-none"
                    >
                      Forms
                    </TabsTrigger>
                    <TabsTrigger 
                      value="sites" 
                      className="px-6 py-4 text-base font-medium border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 data-[state=active]:text-green-600 text-gray-600 hover:text-gray-900 rounded-none"
                    >
                      Sites
                    </TabsTrigger>
                    <TabsTrigger 
                      value="performance" 
                      className="px-6 py-4 text-base font-medium border-0 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-green-500 data-[state=active]:text-green-600 text-gray-600 hover:text-gray-900 rounded-none"
                    >
                      Campaign Performance
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* Header Configuration */}
                <TabsContent value="header" className="mt-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Header Configuration</h3>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        handleConfigUpdate('header', formData);
                      }} className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-1">Company Name</label>
                          <Input 
                            name="companyName" 
                            defaultValue={config.header?.companyName || ''} 
                            placeholder="Enter company name"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Contact Name</label>
                          <Input 
                            name="contactName" 
                            defaultValue={config.header?.contactName || ''} 
                            placeholder="Enter contact name"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-1">Contact Email</label>
                          <Input 
                            name="contactEmail" 
                            type="email"
                            defaultValue={config.header?.contactEmail || ''} 
                            placeholder="Enter contact email"
                            required
                          />
                        </div>
                        <Button type="submit" disabled={updateConfigMutation.isPending} className="bg-green-600 hover:bg-green-700">
                          <Save className="w-4 h-4 mr-2" />
                          {updateConfigMutation.isPending ? 'Updating...' : 'Update Header'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Dashboard Metrics */}
                <TabsContent value="dashboard" className="mt-6">
                  <div className="space-y-6">
                    {/* Subscribers Section */}
                    <Card>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Subscribers</h3>
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          const formData = new FormData(e.currentTarget);
                          handleConfigUpdate('dashboard', formData);
                        }} className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-1">Total Active Subscribers</label>
                              <Input 
                                name="totalActiveSubscribers" 
                                type="number"
                                defaultValue={config.dashboard?.totalActiveSubscribers || 0} 
                                placeholder="Enter total active subscribers"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">Unsubscribed</label>
                              <Input 
                                name="unsubscribed" 
                                type="number"
                                defaultValue={config.dashboard?.unsubscribed || 0} 
                                placeholder="Enter unsubscribed count"
                                required
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-1">New Subscribers Today</label>
                              <Input 
                                name="newSubscribersToday" 
                                type="number"
                                defaultValue={config.dashboard?.newSubscribersToday || 0} 
                                placeholder="Enter new subscribers today"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">New Subscribers This Month</label>
                              <Input 
                                name="newSubscribersMonth" 
                                type="number"
                                defaultValue={config.dashboard?.newSubscribersMonth || 0} 
                                placeholder="Enter new subscribers this month"
                                required
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-1">Total Emails Sent</label>
                              <Input 
                                name="emailsSent" 
                                type="number"
                                defaultValue={config.dashboard?.emailsSent || 0} 
                                placeholder="Enter total emails sent"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">Total Opens</label>
                              <Input 
                                name="opens" 
                                type="number"
                                defaultValue={config.dashboard?.opens || 0} 
                                placeholder="Enter total opens"
                                required
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium mb-1">Total Clicks</label>
                              <Input 
                                name="clicks" 
                                type="number"
                                defaultValue={config.dashboard?.clicks || 0} 
                                placeholder="Enter total clicks"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium mb-1">Click-to-Open Rate (%)</label>
                              <Input 
                                name="ctor" 
                                type="number"
                                step="0.1"
                                defaultValue={config.dashboard?.ctor || 0} 
                                placeholder="Enter CTOR percentage"
                                required
                              />
                            </div>
                          </div>
                          <Button type="submit" disabled={updateConfigMutation.isPending} className="bg-green-600 hover:bg-green-700">
                            <Save className="w-4 h-4 mr-2" />
                            {updateConfigMutation.isPending ? 'Updating...' : 'Update Dashboard Metrics'}
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Automations */}
                <TabsContent value="automations" className="mt-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Automation Metrics</h3>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        handleConfigUpdate('automations', formData);
                      }} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">Active Automations</label>
                            <Input 
                              name="activeAutomations" 
                              type="number"
                              defaultValue={config.automations?.activeAutomations || 0} 
                              placeholder="Enter active automations count"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Subscribers in Queue</label>
                            <Input 
                              name="subscribersInQueue" 
                              type="number"
                              defaultValue={config.automations?.subscribersInQueue || 0} 
                              placeholder="Enter subscribers in queue"
                              required
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">Completed Automations</label>
                            <Input 
                              name="completedAutomations" 
                              type="number"
                              defaultValue={config.automations?.completedAutomations || 0} 
                              placeholder="Enter completed automations"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Automation Emails Sent</label>
                            <Input 
                              name="automationEmailsSent" 
                              type="number"
                              defaultValue={config.automations?.automationEmailsSent || 0} 
                              placeholder="Enter automation emails sent"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Automation Unsubscribed</label>
                            <Input 
                              name="automationUnsubscribed" 
                              type="number"
                              defaultValue={config.automations?.automationUnsubscribed || 0} 
                              placeholder="Enter automation unsubscribed"
                              required
                            />
                          </div>
                        </div>
                        <Button type="submit" disabled={updateConfigMutation.isPending} className="bg-green-600 hover:bg-green-700">
                          <Save className="w-4 h-4 mr-2" />
                          {updateConfigMutation.isPending ? 'Updating...' : 'Update Automation Metrics'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Forms */}
                <TabsContent value="forms" className="mt-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Form Metrics</h3>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        handleConfigUpdate('forms', formData);
                      }} className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">Active Forms</label>
                            <Input 
                              name="activeForms" 
                              type="number"
                              defaultValue={config.forms?.activeForms || 0} 
                              placeholder="Enter active forms count"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Form Signups</label>
                            <Input 
                              name="formSignups" 
                              type="number"
                              defaultValue={config.forms?.formSignups || 0} 
                              placeholder="Enter form signups count"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Form Conversion Rate (%)</label>
                            <Input 
                              name="formConversionRate" 
                              type="number"
                              step="0.01"
                              defaultValue={config.forms?.formConversionRate || 0} 
                              placeholder="Enter form conversion rate"
                              required
                            />
                          </div>
                        </div>
                        <Button type="submit" disabled={updateConfigMutation.isPending} className="bg-green-600 hover:bg-green-700">
                          <Save className="w-4 h-4 mr-2" />
                          {updateConfigMutation.isPending ? 'Updating...' : 'Update Form Metrics'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Sites */}
                <TabsContent value="sites" className="mt-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Site Metrics</h3>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        handleConfigUpdate('sites', formData);
                      }} className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">Published Sites</label>
                            <Input 
                              name="publishedSites" 
                              type="number"
                              defaultValue={config.sites?.publishedSites || 0} 
                              placeholder="Enter published sites count"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Site Signups</label>
                            <Input 
                              name="siteSignups" 
                              type="number"
                              defaultValue={config.sites?.siteSignups || 0} 
                              placeholder="Enter site signups count"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-1">Site Conversion Rate (%)</label>
                            <Input 
                              name="siteConversionRate" 
                              type="number"
                              step="0.01"
                              defaultValue={config.sites?.siteConversionRate || 0} 
                              placeholder="Enter site conversion rate"
                              required
                            />
                          </div>
                        </div>
                        <Button type="submit" disabled={updateConfigMutation.isPending} className="bg-green-600 hover:bg-green-700">
                          <Save className="w-4 h-4 mr-2" />
                          {updateConfigMutation.isPending ? 'Updating...' : 'Update Site Metrics'}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Campaign Performance */}
                <TabsContent value="performance" className="mt-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Campaign Performance by Month</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Note: Campaign performance data is currently managed through the backend configuration. 
                        Advanced editing features will be available in future updates.
                      </p>
                      {config.campaignPerformance && (
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse border border-gray-300">
                            <thead>
                              <tr className="bg-gray-50">
                                <th className="border border-gray-300 px-4 py-2 text-left">Month</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Campaigns</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Emails Sent</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Opened</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Clicked</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Unsubscribed</th>
                                <th className="border border-gray-300 px-4 py-2 text-left">Spam</th>
                              </tr>
                            </thead>
                            <tbody>
                              {config.campaignPerformance.map((item, index) => (
                                <tr key={index}>
                                  <td className="border border-gray-300 px-4 py-2">{item.month}</td>
                                  <td className="border border-gray-300 px-4 py-2">{item.campaigns}</td>
                                  <td className="border border-gray-300 px-4 py-2">{item.emailsSent.toLocaleString()}</td>
                                  <td className="border border-gray-300 px-4 py-2">{item.opened.toLocaleString()}</td>
                                  <td className="border border-gray-300 px-4 py-2">{item.clicked.toLocaleString()}</td>
                                  <td className="border border-gray-300 px-4 py-2">{item.unsubscribed.toLocaleString()}</td>
                                  <td className="border border-gray-300 px-4 py-2">{item.spam.toLocaleString()}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}