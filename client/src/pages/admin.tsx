import React, { useState } from "react";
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
import { Settings, Trash2, Plus, Save, Edit } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import AdminSubscribersPage from './admin-subscribers';

interface IndividualForm {
  id: string;
  image: string;
  title: string;
  name: string;
  created: string;
  lastRegistration: string;
  subscribers: number;
  popUps: number;
  conversion: number;
  status: string;
  builtWith: string;
  enabled: boolean;
}

interface IndividualSite {
  id: string;
  image: string;
  title: string;
  name: string;
  created: string;
  lastVisit: string;
  visitors: number;
  signups: number;
  conversion: number;
  status: string;
  domain: string;
}

interface IndividualAutomation {
  id: string;
  image: string;
  title: string;
  name: string;
  created: string;
  lastTriggered: string;
  subscribers: number;
  emailsSent: number;
  opened: number;
  clicked: number;
  status: string;
  trigger: string;
}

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
  campaigns: {
    emailsSent: number;
    opens: number;
    clicks: number;
    ctor: number;
  };
  automations: {
    activeAutomations: number;
    subscribersInQueue: number;
    completedAutomations: number;
    automationEmailsSent: number;
    automationUnsubscribed: number;
    individualAutomations?: IndividualAutomation[];
  };
  forms: {
    activeForms: number;
    formSignups: number;
    formConversionRate: number;
    individualForms?: IndividualForm[];
  };
  sites: {
    publishedSites: number;
    siteSignups: number;
    siteConversionRate: number;
    individualSites?: IndividualSite[];
  };
  campaignPerformance: Array<{
    month: string;
    campaigns: number;
    emailsSent: number;
    opened: number;
    clicked: number;
    unsubscribed: number;
    spam: number;
  }>;
}

interface Campaign {
  id: string;
  title: string;
  subject: string;
  content: string;
  status: string;
  type: string;
  imageUrl?: string;
  emailTemplateUrl?: string;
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
  const [editingItem, setEditingItem] = useState<{ type: string; data: any } | null>(null);
  const [editingFormId, setEditingFormId] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [editingSiteId, setEditingSiteId] = useState<string | null>(null);
  const [siteData, setSiteData] = useState<any>({});
  const [editingAutomationId, setEditingAutomationId] = useState<string | null>(null);
  const [automationData, setAutomationData] = useState<any>({});
  const [performanceData, setPerformanceData] = useState<any[]>([]);
  const [activeReportSection, setActiveReportSection] = useState("overview");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch admin configuration
  const { data: adminConfig, isLoading: adminConfigLoading } = useQuery<AdminConfig>({
    queryKey: ['/api/admin/config'],
  });

  // Update performance data when adminConfig changes
  React.useEffect(() => {
    if (adminConfig?.campaignPerformance) {
      setPerformanceData(adminConfig.campaignPerformance);
    }
  }, [adminConfig?.campaignPerformance]);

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
      showToast('Configuration updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['/api/admin/config'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/header-config'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/metrics'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/campaign-performance'] });
    },
    onError: () => {
      showToast('Failed to update configuration', 'error');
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
      showToast('Subscriber added successfully!');
      queryClient.invalidateQueries({ queryKey: ['/api/campaigns'] });
      setEditingItem(null);
    },
    onError: () => {
      showToast('Failed to update campaign', 'error');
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
      showToast('Link added successfully!');
      queryClient.invalidateQueries({ queryKey: ['/api/campaigns'] });
      setEditingItem(null);
    },
    onError: () => {
      showToast('Please select a campaign first', 'error');
    },
  });

  const deleteCampaignMutation = useMutation({
    mutationFn: (id: string) => {
      return fetch(`/api/campaigns/${id}`, {
        method: 'DELETE'
      }).then(res => res.ok ? res : Promise.reject('Delete failed'));
    },
    onSuccess: () => {
      showToast('Campaign deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['/api/campaigns'] });
    },
    onError: () => {
      showToast('Failed to delete campaign', 'error');
    },
  });

  const handleSaveConfig = (updatedConfig: AdminConfig) => {
    updateConfigMutation.mutate(updatedConfig);
  };

  // Toast notification helper
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    toast({ 
      title: message,
      variant: type === 'error' ? 'destructive' : 'default'
    });
  };

  const renderHeaderConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Header Configuration</h3>
      {adminConfig && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...adminConfig,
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
              <Input name="companyName" defaultValue={adminConfig.header.companyName} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Contact Name</label>
              <Input name="contactName" defaultValue={adminConfig.header.contactName} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Contact Email</label>
              <Input name="contactEmail" type="email" defaultValue={adminConfig.header.contactEmail} />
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
      {adminConfig && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...adminConfig,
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
              <Input name="totalActiveSubscribers" type="number" defaultValue={adminConfig.dashboard.totalActiveSubscribers} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Subscribers Today</label>
              <Input name="newSubscribersToday" type="number" defaultValue={adminConfig.dashboard.newSubscribersToday} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Subscribers This Month</label>
              <Input name="newSubscribersMonth" type="number" defaultValue={adminConfig.dashboard.newSubscribersMonth} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Unsubscribed</label>
              <Input name="unsubscribed" type="number" defaultValue={adminConfig.dashboard.unsubscribed} />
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
      {adminConfig && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...adminConfig,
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
              <Input name="emailsSent" type="number" defaultValue={adminConfig.campaigns?.emailsSent || 0} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Opens</label>
              <Input name="opens" type="number" defaultValue={adminConfig.campaigns?.opens || 1} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Clicks</label>
              <Input name="clicks" type="number" defaultValue={adminConfig.campaigns?.clicks || 0} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">CTOR (%)</label>
              <Input name="ctor" type="number" step="0.01" defaultValue={adminConfig.campaigns?.ctor || 0.00} />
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
    if (adminConfig) {
      handleSaveConfig({
        ...adminConfig,
        campaignPerformance: performanceData
      });
    }
  };

  const renderCampaignPerformanceConfig = () => {

    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Campaign Performance by Month</h3>
        {adminConfig && (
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
      {adminConfig && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...adminConfig,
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
              <Input name="activeAutomations" type="number" defaultValue={adminConfig.automations?.activeAutomations || 23} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subscribers in the Queue</label>
              <Input name="subscribersInQueue" type="number" defaultValue={adminConfig.automations?.subscribersInQueue || 450} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Completed Subscribers</label>
              <Input name="completedAutomations" type="number" defaultValue={adminConfig.automations?.completedAutomations || 189} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Emails Sent</label>
              <Input name="automationEmailsSent" type="number" defaultValue={adminConfig.automations?.automationEmailsSent || 5670} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Unsubscribed</label>
              <Input name="automationUnsubscribed" type="number" defaultValue={adminConfig.automations?.automationUnsubscribed || 89} />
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
      {adminConfig && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...adminConfig,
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
              <Input name="activeForms" type="number" defaultValue={adminConfig.forms?.activeForms || 12} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Signups</label>
              <Input name="formSignups" type="number" defaultValue={adminConfig.forms?.formSignups || 890} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Avg. Conversion Rate (%)</label>
              <Input name="formConversionRate" type="number" step="0.01" defaultValue={adminConfig.forms?.formConversionRate || 12.50} />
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
      {adminConfig && (
        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const updatedConfig = {
            ...adminConfig,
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
              <Input name="publishedSites" type="number" defaultValue={adminConfig.sites?.publishedSites || 3} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Signups</label>
              <Input name="siteSignups" type="number" defaultValue={adminConfig.sites?.siteSignups || 234} />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Avg. Conversion Rate (%)</label>
              <Input name="siteConversionRate" type="number" step="0.01" defaultValue={adminConfig.sites?.siteConversionRate || 8.90} />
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

  const renderCampaignReportsConfig = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Campaign Reports Configuration</h3>
      <p className="text-sm text-gray-600 mb-6">
        Manage individual campaign report data. Each campaign has its own analytics that can be viewed in their specific report pages.
      </p>
      <div className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">📊 Dedicated Campaign Reports Admin</h4>
          <p className="text-sm text-blue-700 mb-3">
            Use our dedicated admin interface to manage all campaign report metrics in one place.
          </p>
          <Button 
            onClick={() => window.location.href = '/admin/campaign-reports'}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Open Campaign Reports Admin
          </Button>
        </div>
        <p className="text-sm text-blue-600">
          Campaign reports are now managed individually per campaign. Visit each campaign's report page to view and edit its specific analytics data.
        </p>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium mb-2">How to manage campaign reports:</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Go to Campaigns page</li>
            <li>• Click on any campaign to view its report</li>
            <li>• Each campaign has unique analytics data</li>
            <li>• Pie charts automatically sum to 100% for accuracy</li>
          </ul>
        </div>
      </div>
    </Card>
  );

  const handleEditForm = (form: IndividualForm) => {
    setEditingFormId(form.id);
    setFormData(form);
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updatedConfig = { ...adminConfig };
      if (updatedConfig.forms?.individualForms) {
        const formIndex = updatedConfig.forms.individualForms.findIndex(f => f.id === editingFormId);
        if (formIndex !== -1) {
          updatedConfig.forms.individualForms[formIndex] = { ...updatedConfig.forms.individualForms[formIndex], ...formData };
        }
      }
      
      await fetch('/api/admin/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedConfig)
      });
      
      queryClient.invalidateQueries({ queryKey: ['/api/admin/config'] });
      setEditingFormId(null);
      setFormData({});
      showToast('Form updated successfully!');
    } catch (error) {
      showToast('Failed to update form', 'error');
    }
  };

  const handleSaveSite = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updatedConfig = { ...adminConfig };
      if (updatedConfig.sites?.individualSites) {
        const siteIndex = updatedConfig.sites.individualSites.findIndex(s => s.id === editingSiteId);
        if (siteIndex !== -1) {
          updatedConfig.sites.individualSites[siteIndex] = { ...updatedConfig.sites.individualSites[siteIndex], ...siteData };
        }
      }
      
      await fetch('/api/admin/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedConfig)
      });
      
      queryClient.invalidateQueries({ queryKey: ['/api/admin/config'] });
      queryClient.invalidateQueries({ queryKey: ['sites'] });
      setEditingSiteId(null);
      setSiteData({});
      showToast('Site updated successfully!');
    } catch (error) {
      showToast('Failed to update site', 'error');
    }
  };

  const handleSaveAutomation = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updatedConfig = { ...adminConfig };
      if (updatedConfig.automations?.individualAutomations) {
        const automationIndex = updatedConfig.automations.individualAutomations.findIndex(a => a.id === editingAutomationId);
        if (automationIndex !== -1) {
          updatedConfig.automations.individualAutomations[automationIndex] = { ...updatedConfig.automations.individualAutomations[automationIndex], ...automationData };
        }
      }
      
      await fetch('/api/admin/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedConfig)
      });
      
      queryClient.invalidateQueries({ queryKey: ['/api/admin/config'] });
      queryClient.invalidateQueries({ queryKey: ['automations'] });
      setEditingAutomationId(null);
      setAutomationData({});
      showToast('Automation updated successfully!');
    } catch (error) {
      showToast('Failed to update automation', 'error');
    }
  };

  const renderFormsManagement = () => {

    return (
      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Individual Forms Management</h3>
          <p className="text-sm text-gray-600 mb-6">
            Edit individual form data that appears on the Forms page. Changes will be reflected immediately.
          </p>
          
          {adminConfig?.forms?.individualForms?.map((form) => (
            <div key={form.id} className="border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <img 
                    src={form.image} 
                    alt={form.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h4 className="font-semibold text-lg">{form.title}</h4>
                    <p className="text-sm text-gray-500">Created {form.created} • Last registration {form.lastRegistration}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm">
                      <span>Subscribers: <strong>{form.subscribers}</strong></span>
                      <span>Pop-ups: <strong>{form.popUps}</strong></span>
                      <span>Conversion: <strong>{form.conversion}%</strong></span>
                    </div>
                  </div>
                </div>
                <Button 
                  onClick={() => handleEditForm(form)}
                  variant="outline"
                  size="sm"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </Card>

        {editingFormId && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Edit Form</h3>
            <form onSubmit={handleSaveForm} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <Input 
                    value={formData.title || ''}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    value={formData.status || 'Active'}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Subscribers</label>
                  <Input 
                    type="number"
                    value={formData.subscribers || 0}
                    onChange={(e) => setFormData({...formData, subscribers: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Pop-ups</label>
                  <Input 
                    type="number"
                    value={formData.popUps || 0}
                    onChange={(e) => setFormData({...formData, popUps: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Conversion (%)</label>
                  <Input 
                    type="number"
                    step="0.01"
                    value={formData.conversion || 0}
                    onChange={(e) => setFormData({...formData, conversion: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Created Date</label>
                  <Input 
                    type="date"
                    value={formData.created || ''}
                    onChange={(e) => setFormData({...formData, created: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Registration</label>
                  <Input 
                    type="date"
                    value={formData.lastRegistration || ''}
                    onChange={(e) => setFormData({...formData, lastRegistration: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Upload Image</label>
                {formData.image && (
                  <img 
                    src={formData.image} 
                    alt="Form preview" 
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                )}
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    className="flex-1 px-3 py-2 text-sm border rounded"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const imageUrl = URL.createObjectURL(file);
                        setFormData({...formData, image: imageUrl});
                        showToast('Image uploaded successfully!');
                      }
                    }}
                  />
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  Upload a PNG, JPG, or GIF image. Recommended size: 400x300px
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingFormId(null);
                    setFormData({});
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save Form
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    );
  };

  const renderSitesManagement = () => {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Individual Sites Management</h3>
          <p className="text-sm text-gray-600">Edit individual site data that appears on the Sites page. Changes will be reflected immediately.</p>
        </div>

        <div className="grid gap-4">
          {adminConfig?.sites?.individualSites?.map((site: any) => (
            <Card key={site.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={site.image} alt={site.title} className="w-12 h-12 rounded object-cover" />
                    <div>
                      <h4 className="font-medium">{site.title}</h4>
                      <p className="text-sm text-gray-600">Created {site.created} • Last visit {site.lastRegistration}</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <p>{site.name}</p>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span>Visitors: {site.views}</span>
                    <span>Signups: {site.subscribed}</span>
                    <span>Conversion: {site.conversion}%</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditingSiteId(site.id);
                    setSiteData(site);
                  }}
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {editingSiteId && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Edit Site</h3>
            <form onSubmit={handleSaveSite} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <Input 
                    value={siteData.title || ''}
                    onChange={(e) => setSiteData({...siteData, title: e.target.value, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Built With</label>
                  <Input 
                    value={siteData.builtWith || 'Website'}
                    onChange={(e) => setSiteData({...siteData, builtWith: e.target.value})}
                    placeholder="Website, Landing Page, etc."
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Subscribed</label>
                  <Input 
                    type="number"
                    value={siteData.subscribed || 0}
                    onChange={(e) => setSiteData({...siteData, subscribed: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Views</label>
                  <Input 
                    type="number"
                    value={siteData.views || 0}
                    onChange={(e) => setSiteData({...siteData, views: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Conversion (%)</label>
                  <Input 
                    type="number"
                    step="0.01"
                    value={siteData.conversion || 0}
                    onChange={(e) => setSiteData({...siteData, conversion: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Created Date</label>
                  <Input 
                    type="date"
                    value={siteData.created || ''}
                    onChange={(e) => setSiteData({...siteData, created: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Last Registration</label>
                  <Input 
                    type="date"
                    value={siteData.lastRegistration || ''}
                    onChange={(e) => setSiteData({...siteData, lastRegistration: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Upload Image</label>
                {siteData.image && (
                  <img 
                    src={siteData.image} 
                    alt="Site preview" 
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                )}
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    className="flex-1 px-3 py-2 text-sm border rounded"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const imageUrl = URL.createObjectURL(file);
                        setSiteData({...siteData, image: imageUrl});
                        showToast('Image uploaded successfully!');
                      }
                    }}
                  />
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  Upload a PNG, JPG, or GIF image. Recommended size: 400x300px
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingSiteId(null);
                    setSiteData({});
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-green-600 hover:bg-green-700"
                >
                  Save Site
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    );
  };

  const renderAutomationsManagement = () => {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Individual Automations Management</h3>
          <p className="text-sm text-gray-600">Edit individual automation data that appears on the Automations page. Changes will be reflected immediately.</p>
        </div>

        <div className="grid gap-4">
          {adminConfig?.automations?.individualAutomations?.map((automation: any) => (
            <Card key={automation.id} className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <img src={automation.image} alt={automation.name} className="w-12 h-12 rounded object-cover" />
                    <div>
                      <h4 className="font-medium">{automation.name}</h4>
                      <p className="text-sm text-gray-600">Created {automation.created}</p>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <p>{automation.description}</p>
                    <p>Trigger: {automation.trigger}</p>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span>Sent: {automation.sent}</span>
                    <span>Opened: {automation.opened}</span>
                    <span>Clicked: {automation.clicked}</span>
                    <span className={`px-2 py-1 rounded text-xs ${automation.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {automation.status}
                    </span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditingAutomationId(automation.id);
                    setAutomationData(automation);
                  }}
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {editingAutomationId && (
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Edit Automation</h3>
            <form onSubmit={handleSaveAutomation} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <Input 
                    value={automationData.name || ''}
                    onChange={(e) => setAutomationData({...automationData, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select 
                    value={automationData.status || 'Inactive'}
                    onChange={(e) => setAutomationData({...automationData, status: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Created Date</label>
                <Input 
                  type="date"
                  value={automationData.created || ''}
                  onChange={(e) => setAutomationData({...automationData, created: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <Input 
                  value={automationData.description || ''}
                  onChange={(e) => setAutomationData({...automationData, description: e.target.value})}
                  placeholder="When subscriber completes a form..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Trigger</label>
                <Input 
                  value={automationData.trigger || ''}
                  onChange={(e) => setAutomationData({...automationData, trigger: e.target.value})}
                  placeholder="Landing Page for Email Subscribers"
                />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Sent</label>
                  <Input 
                    type="number"
                    value={automationData.sent || 0}
                    onChange={(e) => setAutomationData({...automationData, sent: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Opened (%)</label>
                  <Input 
                    value={automationData.opened || '0%'}
                    onChange={(e) => setAutomationData({...automationData, opened: e.target.value})}
                    placeholder="100%"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Clicked (%)</label>
                  <Input 
                    value={automationData.clicked || '0%'}
                    onChange={(e) => setAutomationData({...automationData, clicked: e.target.value})}
                    placeholder="100%"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Upload Image</label>
                {automationData.image && (
                  <img 
                    src={automationData.image} 
                    alt="Automation preview" 
                    className="w-full h-32 object-cover rounded mb-2"
                  />
                )}
                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    className="flex-1 px-3 py-2 text-sm border rounded"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const imageUrl = URL.createObjectURL(file);
                        setAutomationData({...automationData, image: imageUrl});
                        showToast('Image uploaded successfully!');
                      }
                    }}
                  />
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  Upload a PNG, JPG, or GIF image. Recommended size: 400x300px
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingAutomationId(null);
                    setAutomationData({});
                  }}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-green-600 hover:bg-green-700"
                >
                  Save Automation
                </Button>
              </div>
            </form>
          </Card>
        )}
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
                  <Edit className="w-4 h-4" />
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
                imageUrl: editingItem.data.imageUrl || '', // Get from state instead of formData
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
                  <label className="block text-sm font-medium mb-1">Campaign Image</label>
                  {editingItem.data.imageUrl && (
                    <img 
                      src={editingItem.data.imageUrl} 
                      alt="Campaign preview" 
                      className="w-full h-32 object-cover rounded mb-2"
                    />
                  )}
                  <div className="flex items-center gap-3">
                    <input
                      type="file"
                      accept="image/*"
                      className="flex-1 px-3 py-2 text-sm border rounded"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const imageUrl = URL.createObjectURL(file);
                          setEditingItem(prev => ({
                            ...prev!,
                            data: { ...prev!.data, imageUrl }
                          }));
                          showToast('Campaign image uploaded successfully!');
                        }
                      }}
                    />
                  </div>
                  <div className="text-sm text-gray-500 mt-1">
                    Upload a PNG, JPG, or GIF image. Recommended size: 400x300px
                  </div>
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

  if (adminConfigLoading) {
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
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="header">Header</TabsTrigger>
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="subscribers">Subscribers</TabsTrigger>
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

            <TabsContent value="subscribers" className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <AdminSubscribersPage />
              </div>
            </TabsContent>

            <TabsContent value="campaign-reports" className="space-y-6">
              {renderCampaignReportsConfig()}
            </TabsContent>

            <TabsContent value="forms" className="space-y-6">
              {renderFormsManagement()}
            </TabsContent>

            <TabsContent value="sites" className="space-y-6">
              {renderSitesManagement()}
            </TabsContent>

            <TabsContent value="automations" className="space-y-6">
              {renderAutomationsManagement()}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {renderEditModal()}
    </div>
  );
}