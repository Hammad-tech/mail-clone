import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Download, 
  RefreshCw, 
  Users, 
  Mail, 
  MousePointerClick, 
  ArrowUp, 
  ArrowDown, 
  BarChart2, 
  Globe, 
  Smartphone, 
  Monitor,
  Save,
  Edit,
  Eye,
  TrendingUp
} from 'lucide-react';

interface SubscriberStats {
  avgOpenRate: number;
  avgClickRate: number;
  newSubscribersMonth: number;
  avgUnsubscribes: number;
  monthlyGrowth: Array<{ month: string; year: string; value: number }>;
  engagementStats: Array<{ label: string; percentage: number }>;
  readingEnvironment: Array<{ label: string; percentage: number }>;
  topDomains: Array<{ domain: string; count: number; percentage: number }>;
  topEmailClients: Array<{ client: string; count: number; percentage: number }>;
}

export function SubscriberStats() {
  const [editingStats, setEditingStats] = useState(false);
  const [localStats, setLocalStats] = useState<SubscriberStats | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Fetch subscriber stats
  const { data: stats, isLoading } = useQuery<SubscriberStats>({
    queryKey: ['/api/subscriber-stats'],
    queryFn: async () => {
      const response = await fetch('/api/subscriber-stats');
      if (!response.ok) {
        throw new Error('Failed to fetch subscriber stats');
      }
      return response.json();
    },
  });

  // Update stats mutation
  const updateStatsMutation = useMutation({
    mutationFn: async (updatedStats: SubscriberStats) => {
      const response = await fetch('/api/subscriber-stats', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedStats),
      });
      if (!response.ok) {
        throw new Error('Failed to update stats');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/subscriber-stats'] });
      setEditingStats(false);
      toast({
        title: 'Stats updated successfully!',
        description: 'Your subscriber statistics have been updated.',
      });
    },
    onError: (error) => {
      console.error('Failed to update stats:', error);
      toast({
        title: 'Failed to update stats',
        description: 'Failed to update stats. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const handleEdit = () => {
    setLocalStats(stats || null);
    setEditingStats(true);
  };

  const handleSave = () => {
    if (localStats) {
      updateStatsMutation.mutate(localStats);
    }
  };

  const handleCancel = () => {
    setEditingStats(false);
    setLocalStats(null);
  };

  const updateMonthlyGrowth = (index: number, field: 'month' | 'year' | 'value', value: string | number) => {
    if (!localStats) return;
    const updated = [...localStats.monthlyGrowth];
    updated[index] = { ...updated[index], [field]: value };
    setLocalStats({ ...localStats, monthlyGrowth: updated });
  };

  const updateEngagementStats = (index: number, percentage: number) => {
    if (!localStats) return;
    const updated = [...localStats.engagementStats];
    updated[index] = { ...updated[index], percentage };
    setLocalStats({ ...localStats, engagementStats: updated });
  };

  const updateReadingEnvironment = (index: number, percentage: number) => {
    if (!localStats) return;
    const updated = [...localStats.readingEnvironment];
    updated[index] = { ...updated[index], percentage };
    setLocalStats({ ...localStats, readingEnvironment: updated });
  };

  const updateTopDomains = (index: number, field: 'domain' | 'count' | 'percentage', value: string | number) => {
    if (!localStats) return;
    const updated = [...localStats.topDomains];
    updated[index] = { ...updated[index], [field]: value };
    setLocalStats({ ...localStats, topDomains: updated });
  };

  const updateTopEmailClients = (index: number, field: 'client' | 'count' | 'percentage', value: string | number) => {
    if (!localStats) return;
    const updated = [...localStats.topEmailClients];
    updated[index] = { ...updated[index], [field]: value };
    setLocalStats({ ...localStats, topEmailClients: updated });
  };

  if (isLoading || !stats) {
    return (
      <div className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="h-4 w-24 bg-muted rounded" />
                <div className="h-6 w-6 bg-muted rounded-full" />
              </CardHeader>
              <CardContent>
                <div className="h-8 w-16 bg-muted rounded mt-2" />
                <div className="h-3 w-24 bg-muted rounded mt-2" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const currentStats = editingStats ? localStats : stats;

  if (!currentStats) return null;

  return (
    <div className="space-y-6">
      {/* Header with Edit Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Subscriber Statistics</h2>
          <p className="text-gray-600">Manage subscriber analytics and metrics</p>
        </div>
        {!editingStats ? (
          <Button onClick={handleEdit} variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit Stats
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={handleCancel} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Main Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Open Rate</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {editingStats ? (
              <Input
                type="number"
                step="0.01"
                value={currentStats.avgOpenRate}
                onChange={(e) => setLocalStats(prev => prev ? { ...prev, avgOpenRate: parseFloat(e.target.value) || 0 } : null)}
                className="text-2xl font-bold"
              />
            ) : (
              <div className="text-2xl font-bold">{currentStats.avgOpenRate}%</div>
            )}
            <p className="text-xs text-muted-foreground">Average email open rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Click Rate</CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {editingStats ? (
              <Input
                type="number"
                step="0.01"
                value={currentStats.avgClickRate}
                onChange={(e) => setLocalStats(prev => prev ? { ...prev, avgClickRate: parseFloat(e.target.value) || 0 } : null)}
                className="text-2xl font-bold"
              />
            ) : (
              <div className="text-2xl font-bold">{currentStats.avgClickRate}%</div>
            )}
            <p className="text-xs text-muted-foreground">Average email click rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg New Subscribers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {editingStats ? (
              <Input
                type="number"
                value={currentStats.newSubscribersMonth}
                onChange={(e) => setLocalStats(prev => prev ? { ...prev, newSubscribersMonth: parseInt(e.target.value) || 0 } : null)}
                className="text-2xl font-bold"
              />
            ) : (
              <div className="text-2xl font-bold">{currentStats.newSubscribersMonth.toLocaleString()}</div>
            )}
            <p className="text-xs text-muted-foreground">per month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Unsubscribes</CardTitle>
            <ArrowDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {editingStats ? (
              <Input
                type="number"
                value={currentStats.avgUnsubscribes}
                onChange={(e) => setLocalStats(prev => prev ? { ...prev, avgUnsubscribes: parseInt(e.target.value) || 0 } : null)}
                className="text-2xl font-bold"
              />
            ) : (
              <div className="text-2xl font-bold">{currentStats.avgUnsubscribes}</div>
            )}
            <p className="text-xs text-muted-foreground">per month</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Growth Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Monthly Growth Rate (Bar Graph Values)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {currentStats.monthlyGrowth.map((item, index) => (
              <div key={index} className="space-y-2">
                <Label className="text-sm font-medium">Month {index + 1}</Label>
                <div className="grid grid-cols-3 gap-2">
                  {editingStats ? (
                    <>
                      <Input
                        placeholder="Month"
                        value={item.month}
                        onChange={(e) => updateMonthlyGrowth(index, 'month', e.target.value)}
                        className="text-sm"
                      />
                      <Input
                        placeholder="Year"
                        value={item.year}
                        onChange={(e) => updateMonthlyGrowth(index, 'year', e.target.value)}
                        className="text-sm"
                      />
                      <Input
                        type="number"
                        placeholder="Value"
                        value={item.value}
                        onChange={(e) => updateMonthlyGrowth(index, 'value', parseInt(e.target.value) || 0)}
                        className="text-sm"
                      />
                    </>
                  ) : (
                    <>
                      <div className="text-sm font-medium">{item.month}</div>
                      <div className="text-sm text-gray-600">{item.year}</div>
                      <div className="text-sm text-gray-600">{item.value}</div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Engagement and Reading Environment */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Subscriber Engagement */}
        <Card>
          <CardHeader>
            <CardTitle>Subscriber Engagement (Pie Chart 1)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentStats.engagementStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <Label className="text-sm">{stat.label}</Label>
                {editingStats ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      step="0.01"
                      value={stat.percentage}
                      onChange={(e) => updateEngagementStats(index, parseFloat(e.target.value) || 0)}
                      className="w-20 text-right"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                ) : (
                  <Badge variant="secondary">{stat.percentage}%</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Reading Environment */}
        <Card>
          <CardHeader>
            <CardTitle>Reading Environment (Pie Chart 2)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {currentStats.readingEnvironment.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <Label className="text-sm">{stat.label}</Label>
                {editingStats ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      step="0.01"
                      value={stat.percentage}
                      onChange={(e) => updateReadingEnvironment(index, parseFloat(e.target.value) || 0)}
                      className="w-20 text-right"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                ) : (
                  <Badge variant="secondary">{stat.percentage}%</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Domains and Email Clients */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Top Domains */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Top Domains
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentStats.topDomains.map((domain, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  {editingStats ? (
                    <>
                      <Input
                        placeholder="Domain"
                        value={domain.domain}
                        onChange={(e) => updateTopDomains(index, 'domain', e.target.value)}
                        className="w-32 text-sm"
                      />
                      <Input
                        type="number"
                        placeholder="Count"
                        value={domain.count}
                        onChange={(e) => updateTopDomains(index, 'count', parseInt(e.target.value) || 0)}
                        className="w-20 text-sm text-center"
                      />
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="%"
                        value={domain.percentage}
                        onChange={(e) => updateTopDomains(index, 'percentage', parseFloat(e.target.value) || 0)}
                        className="w-16 text-sm text-center"
                      />
                    </>
                  ) : (
                    <>
                      <span className="font-medium">{domain.domain}</span>
                      <span className="text-gray-600">{domain.count}</span>
                      <Badge variant="outline">{domain.percentage}%</Badge>
                    </>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Email Clients */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              Top Email Clients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentStats.topEmailClients.map((client, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  {editingStats ? (
                    <>
                      <Input
                        placeholder="Client"
                        value={client.client}
                        onChange={(e) => updateTopEmailClients(index, 'client', e.target.value)}
                        className="w-32 text-sm"
                      />
                      <Input
                        type="number"
                        placeholder="Count"
                        value={client.count}
                        onChange={(e) => updateTopEmailClients(index, 'count', parseInt(e.target.value) || 0)}
                        className="w-20 text-sm text-center"
                      />
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="%"
                        value={client.percentage}
                        onChange={(e) => updateTopEmailClients(index, 'percentage', parseFloat(e.target.value) || 0)}
                        className="w-16 text-sm text-center"
                      />
                    </>
                  ) : (
                    <>
                      <span className="font-medium">{client.client}</span>
                      <span className="text-gray-600">{client.count}</span>
                      <Badge variant="outline">{client.percentage}%</Badge>
                    </>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
