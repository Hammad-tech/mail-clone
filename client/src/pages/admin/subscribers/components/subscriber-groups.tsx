import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Edit, Save, X, Users, Eye, MousePointerClick, Calendar } from 'lucide-react';

interface GroupData {
  id: string;
  name: string;
  description: string;
  subscriberCount: number;
  openRate: string; // decimal type in database
  clickRate: string; // decimal type in database
  createdAt: string;
}

export function SubscriberGroups() {
  const [editingGroup, setEditingGroup] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<GroupData>>({});
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Fetch groups data
  const { data: groups = [], isLoading } = useQuery<GroupData[]>({
    queryKey: ['subscriber-groups'],
    queryFn: async () => {
      const response = await fetch('/api/groups');
      if (!response.ok) {
        throw new Error('Failed to fetch groups');
      }
      return response.json();
    },
  });

  // Update group mutation
  const updateGroupMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<GroupData> }) => {
      const response = await fetch(`/api/groups/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update group');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriber-groups'] });
      setEditingGroup(null);
      setEditData({});
      toast({
        title: 'Group updated successfully!',
        description: 'Your subscriber group has been updated.',
      });
    },
    onError: (error) => {
      console.error('Failed to update group:', error);
      toast({
        title: 'Failed to update group',
        description: `Failed to update group: ${error.message}`,
        variant: 'destructive',
      });
    },
  });

  const handleEdit = (group: GroupData) => {
    setEditingGroup(group.id);
    setEditData(group);
  };

  const handleSave = (id: string) => {
    updateGroupMutation.mutate({ id, data: editData });
  };

  const handleCancel = () => {
    setEditingGroup(null);
    setEditData({});
  };

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 w-32 bg-muted rounded" />
            </CardHeader>
            <CardContent>
              <div className="h-3 w-24 bg-muted rounded mb-2" />
              <div className="h-6 w-16 bg-muted rounded mb-2" />
              <div className="h-4 w-20 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (groups.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Users className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-1">No groups found</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Create your first subscriber group to get started.
        </p>
        <Button>
          <Users className="h-4 w-4 mr-2" />
          Create Group
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => {
        const isEditing = editingGroup === group.id;
        return (
          <Card key={group.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {isEditing ? (
                    <Input
                      value={editData.name || group.name}
                      onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                      className="text-lg font-semibold mb-2"
                    />
                  ) : (
                    <CardTitle className="text-lg">{group.name}</CardTitle>
                  )}
                  {isEditing ? (
                    <Input
                      value={editData.description || group.description}
                      onChange={(e) => setEditData(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Group description"
                      className="text-sm text-gray-600"
                    />
                  ) : (
                    <p className="text-sm text-gray-600">{group.description}</p>
                  )}
                </div>
                {!isEditing && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleEdit(group)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Subscribers Count */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Subscribers</span>
                </div>
                {isEditing ? (
                  <Input
                    type="number"
                    value={editData.subscriberCount ?? group.subscriberCount}
                    onChange={(e) => setEditData(prev => ({ ...prev, subscriberCount: parseInt(e.target.value) || 0 }))}
                    className="w-20 text-right"
                  />
                ) : (
                  <Badge variant="secondary">{group.subscriberCount}</Badge>
                )}
              </div>

              {/* Open Rate */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Open rate</span>
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <Input
                      type="number"
                      step="0.01"
                      value={editData.openRate ?? group.openRate}
                      onChange={(e) => setEditData(prev => ({ ...prev, openRate: e.target.value }))}
                      className="w-16 text-right"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                ) : (
                  <Badge variant="outline">{group.openRate}%</Badge>
                )}
              </div>

              {/* Click Rate */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MousePointerClick className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Click rate</span>
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-1">
                    <Input
                      type="number"
                      step="0.01"
                      value={editData.clickRate ?? group.clickRate}
                      onChange={(e) => setEditData(prev => ({ ...prev, clickRate: e.target.value }))}
                      className="w-16 text-right"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                ) : (
                  <Badge variant="outline">{group.clickRate}%</Badge>
                )}
              </div>

              {/* Created Date */}
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Calendar className="h-3 w-3" />
                <span>Created {format(new Date(group.createdAt), 'MMM dd, yyyy')}</span>
              </div>

              {/* Edit Actions */}
              {isEditing && (
                <div className="flex gap-2 pt-2">
                  <Button
                    size="sm"
                    onClick={() => handleSave(group.id)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCancel}
                    className="flex-1"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
