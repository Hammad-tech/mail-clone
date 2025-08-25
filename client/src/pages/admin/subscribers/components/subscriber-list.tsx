import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { MoreHorizontal, Mail, Users, MousePointerClick, Calendar, Clock, Plus, Edit, Save, X } from 'lucide-react';

interface SubscriberData {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  status: string;
  subscribedAt: string;
  unsubscribedAt?: string;
  // These fields might not exist in the database yet
  sent?: number;
  opens?: number;
  clicks?: number;
  location?: string;
}

interface SubscriberListProps {
  searchQuery: string;
  showAddForm?: boolean;
  onShowAddForm?: (show: boolean) => void;
}

export function SubscriberList({ searchQuery, showAddForm, onShowAddForm }: SubscriberListProps) {
  const [selectedSubscribers, setSelectedSubscribers] = useState<string[]>([]);
  const [editingSubscriber, setEditingSubscriber] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<SubscriberData>>({});
  const queryClient = useQueryClient();
  
  // Fetch subscriber data
  const { data: subscribers = [], isLoading } = useQuery<SubscriberData[]>({
    queryKey: ['subscribers', { search: searchQuery }],
    queryFn: async () => {
      const response = await fetch('/api/subscribers?limit=100');
      if (!response.ok) {
        throw new Error('Failed to fetch subscribers');
      }
      const data = await response.json();
      return data.data || [];
    },
  });

  // Update subscriber mutation
  const updateSubscriberMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<SubscriberData> }) => {
      const response = await fetch(`/api/subscribers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Failed to update subscriber');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscribers'] });
      setEditingSubscriber(null);
      setEditData({});
    },
  });

  const toggleSelectSubscriber = (id: string) => {
    setSelectedSubscribers(prev => 
      prev.includes(id) 
        ? prev.filter(subId => subId !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAllSubscribers = () => {
    if (selectedSubscribers.length === subscribers.length) {
      setSelectedSubscribers([]);
    } else {
      setSelectedSubscribers(subscribers.map(sub => sub.id));
    }
  };

  const handleEdit = (subscriber: SubscriberData) => {
    setEditingSubscriber(subscriber.id);
    setEditData(subscriber);
  };

  const handleSave = (id: string) => {
    updateSubscriberMutation.mutate({ id, data: editData });
  };

  const handleCancel = () => {
    setEditingSubscriber(null);
    setEditData({});
  };

  const filteredSubscribers = subscribers.filter(subscriber =>
    subscriber.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-muted/20 rounded-md animate-pulse" />
        ))}
      </div>
    );
  }

  if (filteredSubscribers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Users className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-1">No subscribers found</h3>
        <p className="text-sm text-muted-foreground mb-4">
          {searchQuery 
            ? 'No subscribers match your search criteria.'
            : 'Get started by adding your first subscriber.'}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={selectedSubscribers.length === filteredSubscribers.length}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedSubscribers(filteredSubscribers.map(s => s.id));
                  } else {
                    setSelectedSubscribers([]);
                  }
                }}
              />
            </TableHead>
            <TableHead>Subscriber</TableHead>
            <TableHead>Sent</TableHead>
            <TableHead>Opens</TableHead>
            <TableHead>Clicks</TableHead>
            <TableHead>Subscribed</TableHead>
            <TableHead>Location</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredSubscribers.map((subscriber) => {
            const isEditing = editingSubscriber === subscriber.id;
            return (
              <TableRow key={subscriber.id}>
                <TableCell>
                  <Checkbox 
                    checked={selectedSubscribers.includes(subscriber.id)}
                    onCheckedChange={() => toggleSelectSubscriber(subscriber.id)}
                    aria-label={`Select ${subscriber.email}`}
                  />
                </TableCell>
                <TableCell>
                  {isEditing ? (
                    <Input
                      value={editData.email || subscriber.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <div className="flex flex-col">
                      <span className="font-medium">{subscriber.email}</span>
                      <span className="text-sm text-muted-foreground">
                        {[subscriber.firstName, subscriber.lastName].filter(Boolean).join(' ') || 'No name'}
                      </span>
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  <span className="text-sm">{subscriber.sent || 0}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{subscriber.opens || 0}</span>
                </TableCell>
                <TableCell>
                  <span className="text-sm">{subscriber.clicks || 0}</span>
                </TableCell>
                <TableCell>
                  <div className="text-sm text-gray-600">
                    {(() => {
                      try {
                        if (!subscriber.subscribedAt) return 'N/A';
                        const date = new Date(subscriber.subscribedAt);
                        if (isNaN(date.getTime())) return 'Invalid Date';
                        return format(date, 'MMM dd, yyyy');
                      } catch (error) {
                        return 'Invalid Date';
                      }
                    })()}
                  </div>
                </TableCell>
                <TableCell>
                  {isEditing ? (
                    <Input
                      value={editData.location || subscriber.location || ''}
                      onChange={(e) => setEditData(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Enter location"
                      className="w-24"
                    />
                  ) : (
                    <div className="text-sm text-gray-600">
                      {subscriber.location || '-'}
                    </div>
                  )}
                </TableCell>
                <TableCell>
                  {isEditing ? (
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        onClick={() => handleSave(subscriber.id)}
                        className="h-8 w-8 p-0 bg-green-600 hover:bg-green-700"
                      >
                        <Save className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCancel}
                        className="h-8 w-8 p-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(subscriber)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
