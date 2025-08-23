import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';
import { Settings, Save, Plus, Edit2, Trash2, Upload, Eye } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface AdminConfig {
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
  };
  campaigns?: {
    emailsSent: number;
    opens: number;
    clicks: number;
    ctor: number;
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
  campaignReports?: {
    // Overview metrics
    totalEmailsSent: number;
    opened: number;
    clicked: number;
    unsubscribed: number;
    hardBounce: number;
    softBounce: number;
    spamComplaints: number;
    forwarded: number;
    socialInteractions: number;
    // Reading environment data
    desktopPercentage: number;
    mobilePercentage: number;
    webmailPercentage: number;
    // Email client data
    emailClients: Array<{
      client: string;
      percentage: number;
    }>;
    // Geographic data
    countries: Array<{
      name: string;
      code: string;
      recipients: number;
    }>;
    // Link activity data
    linkActivity: Array<{
      label: string;
      url: string;
      uniqueClicks: number;
      totalClicks: number;
    }>;
    // Subscriber activity sample
    subscriberActivity: Array<{
      email: string;
      opens: number;
      clicks: number;
    }>;
    // Email details
    emailSubject: string;
    emailSender: string;
    emailLanguage: string;
  };
}

interface Campaign {
  id: string;
  title: string;
  subject: string;
  content: string;
  status: string;
  type: string;
  imageUrl?: string;
  recipientCount: number;
  deliveredCount: number;
  openedCount: number;
  clickedCount: number;
  sentAt?: string;
  createdAt: string;
}

interface Form {
  id: string;
  name: string;
  description: string;
  type: string;
  status: string;
  imageUrl?: string;
  subscriberCount: number;
  conversionRate: number;
  createdAt: string;
}

interface Site {
  id: string;
  name: string;
  url: string;
  description: string;
  status: string;
  imageUrl?: string;
  visits: number;
  conversions: number;
  createdAt: string;
}

interface Automation {
  id: string;
  name: string;
  description: string;
  status: string;
  trigger: string;
  subscriberCount: number;
  openRate: number;
  clickRate: number;
  createdAt: string;
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('header');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [performanceData, setPerformanceData] = useState<any[]>([]);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch admin configuration
  const { data: config, isLoading: configLoading } = useQuery<AdminConfig>({
    queryKey: ['/api/admin/config'],
  });

  // Update performance data when config changes
  React.useEffect(() => {
    if (config?.campaignPerformance) {
      setPerformanceData(config.campaignPerformance);
    }
  }, [config?.campaignPerformance]);

  // Fetch data for each section
  const { data: campaigns = [] } = useQuery<Campaign[]>({
    queryKey: ['/api/campaigns'],
  });

  const { data: subscribers = [] } = useQuery({
    queryKey: ['/api/subscribers'],
  });

  const { data: forms = [] } = useQuery<Form[]>({
    queryKey: ['/api/admin/forms'],
  });

  const { data: sites = [] } = useQuery<Site[]>({
    queryKey: ['/api/admin/sites'],
  });

  const { data: automations = [] } = useQuery<Automation[]>({
    queryKey: ['/api/admin/automations'],
  });

  // Update mutations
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
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/campaign-performance'] });
    },
  });

  const updateCampaignMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Campaign> }) => {
      return fetch(`/api/campaigns/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },
    onSuccess: () => {
      toast({ title: 'Campaign updated successfully!' });
      queryClient.invalidateQueries({ queryKey: ['/api/campaigns'] });
      setEditingItem(null);
    },
  });

  const createCampaignMutation = useMutation({
    mutationFn: (data: Partial<Campaign>) => {
      return fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(res => res.json());
    },
    onSuccess: () => {
      toast({ title: 'Campaign created successfully!' });
      queryClient.invalidateQueries({ queryKey: ['/api/campaigns'] });
      setEditingItem(null);
    },
  });

  const deleteCampaignMutation = useMutation({
    mutationFn: (id: string) => {
      return fetch(`/api/campaigns/${id}`, {
        method: 'DELETE'
      }).then(res => res.ok ? res : Promise.reject('Delete failed'));
    },
    onSuccess: () => {
      toast({ title: 'Campaign deleted successfully!' });
      queryClient.invalidateQueries({ queryKey: ['/api/campaigns'] });
    },
  });

  const handleSaveConfig = (updatedConfig: AdminConfig) => {
    updateConfigMutation.mutate(updatedConfig);
  };

  const renderHeaderConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Header Configuration</h3>
      {config && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...config,
            header: {
              companyName: formData.get('companyName') as string,
              contactName: formData.get('contactName') as string,
              contactEmail: formData.get('contactEmail') as string,
            }
          };
          handleSaveConfig(updatedConfig);
        }}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Company Name</label>
              <Input name="companyName" defaultValue={config.header.companyName} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Contact Name</label>
              <Input name="contactName" defaultValue={config.header.contactName} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Contact Email</label>
              <Input name="contactEmail" type="email" defaultValue={config.header.contactEmail} />
            </div>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">
              <Save className="w-4 h-4 mr-2" />
              Save Header Config
            </Button>
          </div>
        </form>
      )}
    </Card>
  );

  const renderDashboardConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Subscribers Metrics</h3>
      {config && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...config,
            dashboard: {
              totalActiveSubscribers: parseInt(formData.get('totalActiveSubscribers') as string),
              newSubscribersToday: parseInt(formData.get('newSubscribersToday') as string),
              newSubscribersMonth: parseInt(formData.get('newSubscribersMonth') as string),
              unsubscribed: parseInt(formData.get('unsubscribed') as string),
            }
          };
          handleSaveConfig(updatedConfig);
        }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Total Active Subscribers</label>
              <Input name="totalActiveSubscribers" type="number" defaultValue={config.dashboard.totalActiveSubscribers} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Subscribers Today</label>
              <Input name="newSubscribersToday" type="number" defaultValue={config.dashboard.newSubscribersToday} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Subscribers This Month</label>
              <Input name="newSubscribersMonth" type="number" defaultValue={config.dashboard.newSubscribersMonth} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Unsubscribed</label>
              <Input name="unsubscribed" type="number" defaultValue={config.dashboard.unsubscribed} />
            </div>
          </div>
          <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
            <Save className="w-4 h-4 mr-2" />
            Save Subscribers Config
          </Button>
        </form>
      )}
    </Card>
  );

  const renderCampaignsConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Campaigns Metrics</h3>
      {config && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...config,
            campaigns: {
              emailsSent: parseInt(formData.get('emailsSent') as string),
              opens: parseInt(formData.get('opens') as string),
              clicks: parseInt(formData.get('clicks') as string),
              ctor: parseFloat(formData.get('ctor') as string),
            }
          };
          handleSaveConfig(updatedConfig);
        }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Emails Sent</label>
              <Input name="emailsSent" type="number" defaultValue={config.campaigns?.emailsSent || 0} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Opens</label>
              <Input name="opens" type="number" defaultValue={config.campaigns?.opens || 1} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Clicks</label>
              <Input name="clicks" type="number" defaultValue={config.campaigns?.clicks || 0} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">CTOR (%)</label>
              <Input name="ctor" type="number" step="0.01" defaultValue={config.campaigns?.ctor || 0.00} />
            </div>
          </div>
          <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
            <Save className="w-4 h-4 mr-2" />
            Save Campaigns Config
          </Button>
        </form>
      )}
    </Card>
  );

  const handlePerformanceChange = (index: number, field: string, value: string | number) => {
    const newData = [...performanceData];
    newData[index] = { ...newData[index], [field]: value };
    setPerformanceData(newData);
  };

  const savePerformanceData = () => {
    if (config) {
      handleSaveConfig({
        ...config,
        campaignPerformance: performanceData
      });
    }
  };

  const renderCampaignPerformanceConfig = () => {

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Campaign Performance by Month</h3>
        {config && (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">Month</th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">Campaigns</th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">Emails Sent</th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">Opened</th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">Clicked</th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">Unsubscribed</th>
                    <th className="border border-gray-200 px-3 py-2 text-left text-sm font-medium">Spam</th>
                  </tr>
                </thead>
                <tbody>
                  {performanceData.map((perf, index) => (
                    <tr key={index}>
                      <td className="border border-gray-200 px-3 py-2">
                        <Input 
                          type="text" 
                          className="w-28 h-8 text-sm"
                          value={perf.month}
                          onChange={(e) => handlePerformanceChange(index, 'month', e.target.value)}
                        />
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <Input 
                          type="number" 
                          className="w-20 h-8 text-sm"
                          value={perf.campaigns}
                          onChange={(e) => handlePerformanceChange(index, 'campaigns', parseInt(e.target.value) || 0)}
                        />
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <Input 
                          type="number" 
                          className="w-24 h-8 text-sm"
                          value={perf.emailsSent}
                          onChange={(e) => handlePerformanceChange(index, 'emailsSent', parseInt(e.target.value) || 0)}
                        />
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <Input 
                          type="number" 
                          className="w-20 h-8 text-sm"
                          value={perf.opened}
                          onChange={(e) => handlePerformanceChange(index, 'opened', parseInt(e.target.value) || 0)}
                        />
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <Input 
                          type="number" 
                          className="w-20 h-8 text-sm"
                          value={perf.clicked}
                          onChange={(e) => handlePerformanceChange(index, 'clicked', parseInt(e.target.value) || 0)}
                        />
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <Input 
                          type="number" 
                          className="w-20 h-8 text-sm"
                          value={perf.unsubscribed}
                          onChange={(e) => handlePerformanceChange(index, 'unsubscribed', parseInt(e.target.value) || 0)}
                        />
                      </td>
                      <td className="border border-gray-200 px-3 py-2">
                        <Input 
                          type="number" 
                          className="w-20 h-8 text-sm"
                          value={perf.spam}
                          onChange={(e) => handlePerformanceChange(index, 'spam', parseInt(e.target.value) || 0)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Button onClick={savePerformanceData} className="bg-green-600 hover:bg-green-700">
              <Save className="w-4 h-4 mr-2" />
              Save Campaign Performance
            </Button>
            <p className="text-sm text-gray-600">Showing all 12 months. Click Save to update dashboard charts.</p>
          </div>
        )}
      </Card>
    );
  };

  const renderAutomationsConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Automations Metrics</h3>
      {config && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...config,
            automations: {
              activeAutomations: parseInt(formData.get('activeAutomations') as string),
              subscribersInQueue: parseInt(formData.get('subscribersInQueue') as string),
              completedAutomations: parseInt(formData.get('completedAutomations') as string),
              automationEmailsSent: parseInt(formData.get('automationEmailsSent') as string),
              automationUnsubscribed: parseInt(formData.get('automationUnsubscribed') as string),
            }
          };
          handleSaveConfig(updatedConfig);
        }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Active Automation Workflows</label>
              <Input name="activeAutomations" type="number" defaultValue={config.automations?.activeAutomations || 23} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subscribers in the Queue</label>
              <Input name="subscribersInQueue" type="number" defaultValue={config.automations?.subscribersInQueue || 450} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Completed Subscribers</label>
              <Input name="completedAutomations" type="number" defaultValue={config.automations?.completedAutomations || 189} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Emails Sent</label>
              <Input name="automationEmailsSent" type="number" defaultValue={config.automations?.automationEmailsSent || 5670} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Unsubscribed</label>
              <Input name="automationUnsubscribed" type="number" defaultValue={config.automations?.automationUnsubscribed || 89} />
            </div>
          </div>
          <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
            <Save className="w-4 h-4 mr-2" />
            Save Automations Config
          </Button>
        </form>
      )}
    </Card>
  );

  const renderFormsConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Forms Metrics</h3>
      {config && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...config,
            forms: {
              activeForms: parseInt(formData.get('activeForms') as string),
              formSignups: parseInt(formData.get('formSignups') as string),
              formConversionRate: parseFloat(formData.get('formConversionRate') as string),
            }
          };
          handleSaveConfig(updatedConfig);
        }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">All Active Forms</label>
              <Input name="activeForms" type="number" defaultValue={config.forms?.activeForms || 12} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Signups</label>
              <Input name="formSignups" type="number" defaultValue={config.forms?.formSignups || 890} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Avg. Conversion Rate (%)</label>
              <Input name="formConversionRate" type="number" step="0.01" defaultValue={config.forms?.formConversionRate || 12.50} />
            </div>
          </div>
          <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
            <Save className="w-4 h-4 mr-2" />
            Save Forms Config
          </Button>
        </form>
      )}
    </Card>
  );

  const renderSitesConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Sites Metrics</h3>
      {config && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...config,
            sites: {
              publishedSites: parseInt(formData.get('publishedSites') as string),
              siteSignups: parseInt(formData.get('siteSignups') as string),
              siteConversionRate: parseFloat(formData.get('siteConversionRate') as string),
            }
          };
          handleSaveConfig(updatedConfig);
        }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">All Published Sites</label>
              <Input name="publishedSites" type="number" defaultValue={config.sites?.publishedSites || 3} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Signups</label>
              <Input name="siteSignups" type="number" defaultValue={config.sites?.siteSignups || 234} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Avg. Conversion Rate (%)</label>
              <Input name="siteConversionRate" type="number" step="0.01" defaultValue={config.sites?.siteConversionRate || 8.90} />
            </div>
          </div>
          <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
            <Save className="w-4 h-4 mr-2" />
            Save Sites Config
          </Button>
        </form>
      )}
    </Card>
  );

  const renderCampaignReportsConfig = () => {
    const [activeReportSection, setActiveReportSection] = useState("overview");

    return (
      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Campaign Reports Analytics</h3>
          <p className="text-sm text-gray-600 mb-6">Configure all campaign report metrics displayed across 5 analytics pages</p>
          
          {/* Sub-tabs for different report sections */}
          <div className="mb-6">
            <div className="flex space-x-4 border-b">
              {['overview', 'environment', 'clients', 'geography', 'links', 'activity', 'email-details'].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveReportSection(section)}
                  className={`pb-2 px-1 border-b-2 text-sm font-medium ${
                    activeReportSection === section
                      ? 'border-green-500 text-green-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          {config && (
            <>
              {/* Overview Metrics */}
              {activeReportSection === "overview" && (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const updatedConfig = {
                    ...config,
                    campaignReports: {
                      ...config.campaignReports,
                      totalEmailsSent: parseInt(formData.get('totalEmailsSent') as string),
                      opened: parseInt(formData.get('opened') as string),
                      clicked: parseInt(formData.get('clicked') as string),
                      unsubscribed: parseInt(formData.get('unsubscribed') as string),
                      hardBounce: parseInt(formData.get('hardBounce') as string),
                      softBounce: parseInt(formData.get('softBounce') as string),
                      spamComplaints: parseInt(formData.get('spamComplaints') as string),
                      forwarded: parseInt(formData.get('forwarded') as string),
                      socialInteractions: parseInt(formData.get('socialInteractions') as string),
                    }
                  };
                  handleSaveConfig(updatedConfig);
                }}>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Total Emails Sent</label>
                      <Input name="totalEmailsSent" type="number" defaultValue={config.campaignReports?.totalEmailsSent || 17530} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Opened 👤</label>
                      <Input name="opened" type="number" defaultValue={config.campaignReports?.opened || 1402} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Clicked 👤</label>
                      <Input name="clicked" type="number" defaultValue={config.campaignReports?.clicked || 294} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Unsubscribed 👤</label>
                      <Input name="unsubscribed" type="number" defaultValue={config.campaignReports?.unsubscribed || 52} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Hard Bounce 👤</label>
                      <Input name="hardBounce" type="number" defaultValue={config.campaignReports?.hardBounce || 2629} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Soft Bounce 👤</label>
                      <Input name="softBounce" type="number" defaultValue={config.campaignReports?.softBounce || 1402} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Spam Complaints 👤</label>
                      <Input name="spamComplaints" type="number" defaultValue={config.campaignReports?.spamComplaints || 1} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Forwarded 👤</label>
                      <Input name="forwarded" type="number" defaultValue={config.campaignReports?.forwarded || 0} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Social Interactions 👤</label>
                      <Input name="socialInteractions" type="number" defaultValue={config.campaignReports?.socialInteractions || 0} />
                    </div>
                  </div>
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
                    <Save className="w-4 h-4 mr-2" />
                    Save Overview Metrics
                  </Button>
                </form>
              )}

              {/* Reading Environment */}
              {activeReportSection === "environment" && (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const updatedConfig = {
                    ...config,
                    campaignReports: {
                      ...config.campaignReports,
                      desktopPercentage: parseInt(formData.get('desktopPercentage') as string),
                      mobilePercentage: parseInt(formData.get('mobilePercentage') as string),
                      webmailPercentage: parseInt(formData.get('webmailPercentage') as string),
                    }
                  };
                  handleSaveConfig(updatedConfig);
                }}>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Desktop (%)</label>
                      <Input name="desktopPercentage" type="number" defaultValue={config.campaignReports?.desktopPercentage || 33} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Mobile (%)</label>
                      <Input name="mobilePercentage" type="number" defaultValue={config.campaignReports?.mobilePercentage || 43} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Webmail (%)</label>
                      <Input name="webmailPercentage" type="number" defaultValue={config.campaignReports?.webmailPercentage || 63} />
                    </div>
                  </div>
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
                    <Save className="w-4 h-4 mr-2" />
                    Save Environment Data
                  </Button>
                </form>
              )}

              {/* Email Clients */}
              {activeReportSection === "clients" && (
                <div>
                  <h4 className="text-md font-medium mb-4">Top Email Clients Configuration</h4>
                  <p className="text-sm text-gray-600 mb-4">Configure the email client distribution shown in reports</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {[
                      { client: 'Gmail', percentage: 28 },
                      { client: 'Apple Mail', percentage: 22 },
                      { client: 'Outlook', percentage: 15 },
                      { client: 'Yahoo Mail', percentage: 12 },
                      { client: 'Samsung Email', percentage: 8 },
                      { client: 'Thunderbird', percentage: 6 },
                      { client: 'AOL Mail', percentage: 4 },
                      { client: 'ProtonMail', percentage: 3 },
                      { client: 'Spark', percentage: 3 },
                      { client: 'Edison Mail', percentage: 2 }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">{item.client}</span>
                        <Input 
                          type="number" 
                          defaultValue={item.percentage}
                          className="w-16 text-center"
                          min="0"
                          max="100"
                        />
                      </div>
                    ))}
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Email Clients Data
                  </Button>
                </div>
              )}

              {/* Geographic Data */}
              {activeReportSection === "geography" && (
                <div>
                  <h4 className="text-md font-medium mb-4">Location Data Configuration</h4>
                  <p className="text-sm text-gray-600 mb-4">Configure country-wise recipient distribution</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {[
                      { name: 'United States', recipients: 10518 },
                      { name: 'Canada', recipients: 2629 },
                      { name: 'United Kingdom', recipients: 1753 },
                      { name: 'Australia', recipients: 1402 },
                      { name: 'Germany', recipients: 1227 }
                    ].map((country, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">{country.name}</span>
                        <Input 
                          type="number" 
                          defaultValue={country.recipients}
                          className="w-24 text-center"
                        />
                      </div>
                    ))}
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Geography Data
                  </Button>
                </div>
              )}

              {/* Link Activity */}
              {activeReportSection === "links" && (
                <div>
                  <h4 className="text-md font-medium mb-4">Link Activity Configuration</h4>
                  <p className="text-sm text-gray-600 mb-4">Configure link click tracking data</p>
                  <div className="space-y-4 mb-4">
                    {[
                      { label: 'Construction Tools', url: 'https://example.com/tools', uniqueClicks: 125, totalClicks: 189 },
                      { label: 'Home Renovation Guide', url: 'https://example.com/guide', uniqueClicks: 89, totalClicks: 134 },
                      { label: 'Contact Us', url: 'https://example.com/contact', uniqueClicks: 67, totalClicks: 78 }
                    ].map((link, index) => (
                      <div key={index} className="grid grid-cols-4 gap-4 p-3 border rounded">
                        <Input defaultValue={link.label} placeholder="Link Label" />
                        <Input defaultValue={link.url} placeholder="URL" />
                        <Input type="number" defaultValue={link.uniqueClicks} placeholder="Unique Clicks" />
                        <Input type="number" defaultValue={link.totalClicks} placeholder="Total Clicks" />
                      </div>
                    ))}
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Link Activity Data
                  </Button>
                </div>
              )}

              {/* Subscriber Activity */}
              {activeReportSection === "activity" && (
                <div>
                  <h4 className="text-md font-medium mb-4">Subscriber Activity Configuration</h4>
                  <p className="text-sm text-gray-600 mb-4">Configure sample subscriber engagement data</p>
                  <div className="space-y-4 mb-4">
                    {[
                      { email: 'user1@example.com', opens: 2, clicks: 1 },
                      { email: 'user2@example.com', opens: 1, clicks: 0 },
                      { email: 'user3@example.com', opens: 1, clicks: 1 },
                      { email: 'user4@example.com', opens: 0, clicks: 0 },
                      { email: 'user5@example.com', opens: 2, clicks: 0 }
                    ].map((subscriber, index) => (
                      <div key={index} className="grid grid-cols-3 gap-4 p-3 border rounded">
                        <Input defaultValue={subscriber.email} placeholder="Email Address" />
                        <Input type="number" defaultValue={subscriber.opens} placeholder="Opens" />
                        <Input type="number" defaultValue={subscriber.clicks} placeholder="Clicks" />
                      </div>
                    ))}
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save Subscriber Activity Data
                  </Button>
                </div>
              )}

              {/* Email Details */}
              {activeReportSection === "email-details" && (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const updatedConfig = {
                    ...config,
                    campaignReports: {
                      ...config.campaignReports,
                      emailSubject: formData.get('emailSubject') as string,
                      emailSender: formData.get('emailSender') as string,
                      emailLanguage: formData.get('emailLanguage') as string,
                    }
                  };
                  handleSaveConfig(updatedConfig);
                }}>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Email Subject</label>
                      <Input 
                        name="emailSubject" 
                        type="text" 
                        defaultValue={config.campaignReports?.emailSubject || "🏠 Planning a Home Renovation? Don't Start Without This!"} 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email Sender</label>
                      <Input 
                        name="emailSender" 
                        type="text" 
                        defaultValue={config.campaignReports?.emailSender || "Great daily Blog (newsletter@greatdailyblog.com)"} 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email Language</label>
                      <Input 
                        name="emailLanguage" 
                        type="text" 
                        defaultValue={config.campaignReports?.emailLanguage || "English"} 
                      />
                    </div>
                  </div>
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 mt-4">
                    <Save className="w-4 h-4 mr-2" />
                    Save Email Details
                  </Button>
                </form>
              )}
            </>
          )}
        </Card>
      </div>
    );
  };

  const renderCampaignsManagement = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Campaign Management</h3>
        <Button 
          onClick={() => setEditingItem({ type: 'campaign', data: {} })}
          className="bg-green-600 hover:bg-green-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Campaign
        </Button>
      </div>

      <div className="grid gap-4">
        {campaigns.map((campaign) => (
          <Card key={campaign.id} className="p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {campaign.imageUrl && (
                    <img src={campaign.imageUrl} alt={campaign.title} className="w-16 h-12 rounded object-cover" />
                  )}
                  <div>
                    <h4 className="font-semibold">{campaign.title}</h4>
                    <p className="text-sm text-gray-600">{campaign.subject}</p>
                  </div>
                </div>
                <div className="flex gap-4 text-sm">
                  <Badge variant={campaign.status === 'sent' ? 'default' : 'secondary'}>
                    {campaign.status}
                  </Badge>
                  <span>Recipients: {campaign.recipientCount}</span>
                  <span>Opens: {campaign.openedCount}</span>
                  <span>Clicks: {campaign.clickedCount}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setEditingItem({ type: 'campaign', data: campaign })}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => deleteCampaignMutation.mutate(campaign.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderEditModal = () => {
    if (!editingItem) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
          <h3 className="text-lg font-semibold mb-4">
            {editingItem.data.id ? 'Edit' : 'Create'} {editingItem.type}
          </h3>
          
          {editingItem.type === 'campaign' && (
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const data = {
                title: formData.get('title') as string,
                subject: formData.get('subject') as string,
                content: formData.get('content') as string,
                type: formData.get('type') as string,
                status: formData.get('status') as string,
                imageUrl: formData.get('imageUrl') as string,
                recipientCount: parseInt(formData.get('recipientCount') as string) || 0,
                deliveredCount: parseInt(formData.get('deliveredCount') as string) || 0,
                openedCount: parseInt(formData.get('openedCount') as string) || 0,
                clickedCount: parseInt(formData.get('clickedCount') as string) || 0,
              };
              
              if (editingItem.data.id) {
                updateCampaignMutation.mutate({ id: editingItem.data.id, data });
              } else {
                createCampaignMutation.mutate(data);
              }
            }}>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <Input name="title" defaultValue={editingItem.data.title || ''} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Subject</label>
                    <Input name="subject" defaultValue={editingItem.data.subject || ''} required />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Content</label>
                  <Textarea name="content" defaultValue={editingItem.data.content || ''} rows={4} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Type</label>
                    <select name="type" defaultValue={editingItem.data.type || 'regular'} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                      <option value="regular">Regular</option>
                      <option value="promotional">Promotional</option>
                      <option value="newsletter">Newsletter</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Status</label>
                    <select name="status" defaultValue={editingItem.data.status || 'draft'} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                      <option value="draft">Draft</option>
                      <option value="sent">Sent</option>
                      <option value="scheduled">Scheduled</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Image URL</label>
                  <Input name="imageUrl" defaultValue={editingItem.data.imageUrl || ''} />
                </div>
                
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Recipients</label>
                    <Input name="recipientCount" type="number" defaultValue={editingItem.data.recipientCount || 0} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Delivered</label>
                    <Input name="deliveredCount" type="number" defaultValue={editingItem.data.deliveredCount || 0} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Opens</label>
                    <Input name="openedCount" type="number" defaultValue={editingItem.data.openedCount || 0} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Clicks</label>
                    <Input name="clickedCount" type="number" defaultValue={editingItem.data.clickedCount || 0} />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-2 mt-6">
                <Button type="button" variant="outline" onClick={() => setEditingItem(null)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  };

  if (configLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Settings className="w-8 h-8 animate-spin mx-auto mb-2" />
          <p>Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        <Header />
        
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl sm:text-3xl font-medium text-gray-900">Admin Panel</h1>
            <Badge variant="secondary">System Administrator</Badge>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="header">Header</TabsTrigger>
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="campaign-reports">Campaign Reports</TabsTrigger>
              <TabsTrigger value="forms">Forms</TabsTrigger>
              <TabsTrigger value="sites">Sites</TabsTrigger>
              <TabsTrigger value="automations">Automations</TabsTrigger>
            </TabsList>

            <TabsContent value="header" className="space-y-6">
              {renderHeaderConfig()}
            </TabsContent>

            <TabsContent value="dashboard" className="space-y-6">
              {renderDashboardConfig()}
              {renderCampaignsConfig()}
              {renderCampaignPerformanceConfig()}
              {renderAutomationsConfig()}
              {renderFormsConfig()}
              {renderSitesConfig()}
            </TabsContent>

            <TabsContent value="campaigns" className="space-y-6">
              {renderCampaignsManagement()}
            </TabsContent>

            <TabsContent value="campaign-reports" className="space-y-6">
              {renderCampaignReportsConfig()}
            </TabsContent>

            <TabsContent value="forms" className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Forms Management</h3>
                <p className="text-gray-600">Forms management page coming soon...</p>
              </Card>
            </TabsContent>

            <TabsContent value="sites" className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Sites Management</h3>
                <p className="text-gray-600">Sites management page coming soon...</p>
              </Card>
            </TabsContent>

            <TabsContent value="automations" className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Automations Management</h3>
                <p className="text-gray-600">Automations management page coming soon...</p>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {renderEditModal()}
    </div>
  );
}