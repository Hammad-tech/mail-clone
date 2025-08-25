import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  ArrowUp, 
  TrendingUp,
  Globe,
  Monitor,
  Edit3,
  Save,
  X
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface EditableStats {
  avgOpenRate: number;
  avgClickRate: number;
  avgNewSubscribers: number;
  avgUnsubscribes: number;
  listGrowth: Array<{ month: string; year: string; subscribers: number }>;
  subscriberEngagement: Array<{ label: string; percentage: number }>;
  readingEnvironment: Array<{ label: string; percentage: number }>;
  topDomains: Array<{ domain: string; count: number; percentage: number }>;
  topEmailClients: Array<{ client: string; count: number; percentage: number }>;
}

const defaultStats: EditableStats = {
  avgOpenRate: 7.21,
  avgClickRate: 0.25,
  avgNewSubscribers: 25713,
  avgUnsubscribes: 32,
  listGrowth: [
    { month: 'March', year: '2025', subscribers: 5000 },
    { month: 'April', year: '2025', subscribers: 8000 },
    { month: 'May', year: '2025', subscribers: 12000 },
    { month: 'June', year: '2025', subscribers: 15524 },
    { month: 'July', year: '2025', subscribers: 18000 },
    { month: 'August', year: '2025', subscribers: 20000 }
  ],
  subscriberEngagement: [
    { label: 'Read never', percentage: 92.79 },
    { label: 'Read sometimes', percentage: 0 },
    { label: 'Read often', percentage: 7.21 }
  ],
  readingEnvironment: [
    { label: 'Webmail', percentage: 95.72 },
    { label: 'Desktop', percentage: 3.66 },
    { label: 'Mobile', percentage: 0.62 }
  ],
  topDomains: [
    { domain: 'gmail.com', count: 12336, percentage: 47.98 },
    { domain: 'yahoo.com', count: 6722, percentage: 26.14 },
    { domain: 'aol.com', count: 2375, percentage: 9.24 },
    { domain: 'hotmail.com', count: 1694, percentage: 6.59 },
    { domain: 'comcast.net', count: 198, percentage: 0.77 }
  ],
  topEmailClients: [
    { client: 'Unknown', count: 768, percentage: 68.51 },
    { client: 'Gmail Image Proxy', count: 296, percentage: 26.4 },
    { client: 'Chrome', count: 29, percentage: 2.59 },
    { client: 'Yahoo! Mail Proxy', count: 7, percentage: 0.62 },
    { client: 'Internet Explorer', count: 6, percentage: 0.53 }
  ]
};

export function SubscriberStats() {
  const [editingStats, setEditingStats] = useState(false);
  const [localStats, setLocalStats] = useState<EditableStats>(defaultStats);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Fetch stats from API
  const { data: stats, isLoading } = useQuery({
    queryKey: ['subscriber-stats'],
    queryFn: async (): Promise<EditableStats> => {
      try {
        const response = await fetch('/api/subscriber-stats');
        if (!response.ok) {
          return defaultStats;
        }
        const data = await response.json();
        return data;
      } catch (error) {
        console.error('Failed to fetch stats:', error);
        return defaultStats;
      }
    }
  });

  // Update stats mutation
  const updateStatsMutation = useMutation({
    mutationFn: async (updatedStats: EditableStats): Promise<EditableStats> => {
      const response = await fetch('/api/subscriber-stats', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedStats)
      });
      if (!response.ok) {
        throw new Error('Failed to update stats');
      }
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriber-stats'] });
      setEditingStats(false);
      toast({ title: 'Success', description: 'Stats updated successfully' });
    },
    onError: (error) => {
      console.error('Failed to update stats:', error);
      toast({ 
        title: 'Error', 
        description: 'Failed to update stats', 
        variant: 'destructive' 
      });
    }
  });

  useEffect(() => {
    if (stats) {
      setLocalStats(stats);
    }
  }, [stats]);

  const handleEdit = () => {
    setEditingStats(true);
  };

  const handleSave = () => {
    updateStatsMutation.mutate(localStats);
  };

  const handleCancel = () => {
    setLocalStats(stats || defaultStats);
    setEditingStats(false);
  };

  const updateLocalStats = (field: keyof EditableStats, value: any) => {
    setLocalStats(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-gray-500">Loading stats...</div>
      </div>
    );
  }

  const displayStats = localStats;

  return (
    <div className="space-y-6">
      {/* Header with edit controls */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Subscriber Statistics</h2>
        {!editingStats ? (
          <Button onClick={handleEdit} variant="outline" size="sm">
            <Edit3 className="h-4 w-4 mr-2" />
            Edit Stats
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button 
              onClick={handleSave} 
              size="sm"
              disabled={updateStatsMutation.isPending}
            >
              <Save className="h-4 w-4 mr-2" />
              {updateStatsMutation.isPending ? 'Saving...' : 'Save'}
            </Button>
            <Button onClick={handleCancel} variant="outline" size="sm">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}
      </div>

      {/* Key Metrics - Editable */}
      <div className="grid grid-cols-4 divide-x divide-gray-200 bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg open rate</div>
          {editingStats ? (
            <Input
              type="number"
              step="0.01"
              value={displayStats.avgOpenRate}
              onChange={(e) => updateLocalStats('avgOpenRate', parseFloat(e.target.value) || 0)}
              className="text-2xl font-bold h-auto border-0 p-0 bg-transparent"
            />
          ) : (
            <div className="text-2xl font-bold text-gray-900">{displayStats.avgOpenRate}%</div>
          )}
        </div>
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg click rate</div>
          {editingStats ? (
            <Input
              type="number"
              step="0.01"
              value={displayStats.avgClickRate}
              onChange={(e) => updateLocalStats('avgClickRate', parseFloat(e.target.value) || 0)}
              className="text-2xl font-bold h-auto border-0 p-0 bg-transparent"
            />
          ) : (
            <div className="text-2xl font-bold text-gray-900">{displayStats.avgClickRate}%</div>
          )}
        </div>
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg new subscribers</div>
          {editingStats ? (
            <Input
              type="number"
              value={displayStats.avgNewSubscribers}
              onChange={(e) => updateLocalStats('avgNewSubscribers', parseInt(e.target.value) || 0)}
              className="text-2xl font-bold h-auto border-0 p-0 bg-transparent"
            />
          ) : (
            <div className="text-2xl font-bold text-gray-900">{displayStats.avgNewSubscribers.toLocaleString()}</div>
          )}
          <div className="text-xs text-gray-500">per month</div>
        </div>
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg unsubscribes</div>
          {editingStats ? (
            <Input
              type="number"
              value={displayStats.avgUnsubscribes}
              onChange={(e) => updateLocalStats('avgUnsubscribes', parseInt(e.target.value) || 0)}
              className="text-2xl font-bold h-auto border-0 p-0 bg-transparent"
            />
          ) : (
            <div className="text-2xl font-bold text-gray-900">{displayStats.avgUnsubscribes}</div>
          )}
          <div className="text-xs text-gray-500">per month</div>
        </div>
      </div>

      {/* List Growth Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            List growth
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Chart visualization - simplified bars */}
            <div className="flex items-end justify-between h-40 border-b border-l pl-4 pb-2">
              {displayStats.listGrowth.map((item, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div 
                    className="bg-blue-500 w-8 rounded-t"
                    style={{ height: `${Math.max((item.subscribers / 20000) * 120, 4)}px` }}
                  />
                  <div className="text-xs text-center">
                    <div>{item.month}</div>
                    <div>{item.year}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Y-axis labels */}
            <div className="flex justify-between text-xs text-gray-500">
              <span>0</span>
              <span>5k</span>
              <span>10k</span>
              <span>15k</span>
              <span>20k</span>
            </div>
            <div className="text-center">
              <span className="text-lg font-semibold">
                Subscribers {displayStats.listGrowth[displayStats.listGrowth.length - 1]?.subscribers.toLocaleString() || '0'}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Two column layout for engagement and reading environment */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Subscriber Engagement Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Subscriber engagement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Simplified pie chart representation */}
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 rounded-full bg-red-500" />
                  <div 
                    className="absolute inset-0 rounded-full bg-green-500"
                    style={{ 
                      clipPath: 'polygon(50% 50%, 50% 0%, 52.6% 0%, 52.6% 50%)'
                    }}
                  />
                </div>
              </div>
              {displayStats.subscriberEngagement.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">{stat.label}</span>
                  <span className="font-semibold">{stat.percentage}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reading Environment Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Reading environment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Simplified pie chart representation */}
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <div className="absolute inset-0 rounded-full bg-blue-500" />
                  <div 
                    className="absolute inset-0 rounded-full bg-orange-500"
                    style={{ 
                      clipPath: 'polygon(50% 50%, 50% 0%, 63% 0%, 63% 50%)'
                    }}
                  />
                  <div 
                    className="absolute inset-0 rounded-full bg-gray-500"
                    style={{ 
                      clipPath: 'polygon(50% 50%, 63% 0%, 64% 0%, 64% 50%)'
                    }}
                  />
                </div>
              </div>
              {displayStats.readingEnvironment.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">{stat.label}</span>
                  <span className="font-semibold">{stat.percentage}%</span>
                </div>
              ))}
            </div>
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
              Top domains
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {displayStats.topDomains.map((domain, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{domain.domain}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium">{domain.count.toLocaleString()}</span>
                    <span className="text-sm text-gray-500">{domain.percentage}%</span>
                  </div>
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
              Top email clients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {displayStats.topEmailClients.map((client, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{client.client}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowUp className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium">{client.count}</span>
                    <span className="text-sm text-gray-500">{client.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
