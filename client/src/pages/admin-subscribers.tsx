import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Plus, Download, Filter, Users, List, BarChart2, X } from 'lucide-react';
import { SubscriberList } from './admin/subscribers/components/subscriber-list';
import { SubscriberGroups } from './admin/subscribers/components/subscriber-groups';
import { SubscriberFields } from './admin/subscribers/components/subscriber-fields';
import { SubscriberStats } from './admin/subscribers/components/subscriber-stats';
import { useToast } from '@/hooks/use-toast';

type TabValue = 'all' | 'groups' | 'fields' | 'stats';

export default function AdminSubscribersPage() {
  const [activeTab, setActiveTab] = useState<TabValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showAddField, setShowAddField] = useState(false);
  const [newSubscriber, setNewSubscriber] = useState({ 
    email: '', 
    sent: 0, 
    opens: 0, 
    clicks: 0, 
    subscribed: new Date().toISOString().split('T')[0], 
    location: '' 
  });
  const [newGroup, setNewGroup] = useState({ name: '', description: '' });
  const [newField, setNewField] = useState({ name: '', type: 'TEXT', tag: '' });
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  
  const handleTabChange = (value: string) => {
    setActiveTab(value as TabValue);
  };

  // Add subscriber mutation
  const addSubscriberMutation = useMutation({
    mutationFn: async (data: typeof newSubscriber) => {
      const response = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Failed to add subscriber');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscribers'] });
      setShowAddForm(false);
      setNewSubscriber({ 
        email: '', 
        sent: 0, 
        opens: 0, 
        clicks: 0, 
        subscribed: new Date().toISOString().split('T')[0], 
        location: '' 
      });
      toast({ title: 'Success', description: 'Subscriber added successfully' });
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to add subscriber', variant: 'destructive' });
    }
  });

  // Create group mutation
  const createGroupMutation = useMutation({
    mutationFn: async (data: typeof newGroup) => {
      const response = await fetch('/api/groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Failed to create group');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      setShowCreateGroup(false);
      setNewGroup({ name: '', description: '' });
      toast({ title: 'Success', description: 'Group created successfully' });
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to create group', variant: 'destructive' });
    }
  });

  // Add field mutation
  const addFieldMutation = useMutation({
    mutationFn: async (data: typeof newField) => {
      const response = await fetch('/api/subscriber-fields', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error('Failed to add field');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriber-fields'] });
      setShowAddField(false);
      setNewField({ name: '', type: 'TEXT', tag: '' });
      toast({ title: 'Success', description: 'Field added successfully' });
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to add field', variant: 'destructive' });
    }
  });

  const handleAddSubscriber = () => {
    setShowAddForm(true);
  };

  const handleCreateGroup = () => {
    setShowCreateGroup(true);
  };

  const handleAddField = () => {
    setShowAddField(true);
  };

  const handleFilter = () => {
    toast({ title: 'Filter', description: 'Filter functionality coming soon' });
  };

  const handleExport = () => {
    toast({ title: 'Export', description: 'Export functionality coming soon' });
  };

  const submitAddSubscriber = () => {
    if (!newSubscriber.email) {
      toast({ title: 'Error', description: 'Email is required', variant: 'destructive' });
      return;
    }
    addSubscriberMutation.mutate(newSubscriber);
  };

  const submitCreateGroup = () => {
    if (!newGroup.name) {
      toast({ title: 'Error', description: 'Group name is required', variant: 'destructive' });
      return;
    }
    createGroupMutation.mutate(newGroup);
  };

  const submitAddField = () => {
    if (!newField.name) {
      toast({ title: 'Error', description: 'Field name is required', variant: 'destructive' });
      return;
    }
    if (!newField.tag) {
      toast({ title: 'Error', description: 'Field tag is required', variant: 'destructive' });
      return;
    }
    addFieldMutation.mutate(newField);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Subscribers</h1>
          <p className="text-muted-foreground">
            {activeTab === 'all' && 'Manage and analyze your subscribers'}
            {activeTab === 'groups' && 'Organize subscribers into groups'}
            {activeTab === 'fields' && 'Manage custom fields for subscribers'}
            {activeTab === 'stats' && 'View subscriber analytics and metrics'}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          {activeTab === 'all' && (
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search subscribers..."
                className="pl-9"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
          )}
          
          <div className="flex gap-2">
            {activeTab === 'all' && (
              <>
                <Button variant="outline" size="sm" onClick={handleFilter}>
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" onClick={handleExport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm" onClick={handleAddSubscriber}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subscriber
                </Button>
              </>
            )}
            {activeTab === 'groups' && (
              <Button size="sm" onClick={handleCreateGroup}>
                <Plus className="h-4 w-4 mr-2" />
                Create Group
              </Button>
            )}
            {activeTab === 'fields' && (
              <Button size="sm" onClick={handleAddField}>
                <Plus className="h-4 w-4 mr-2" />
                Add Field
              </Button>
            )}
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 max-w-md">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            All Subscribers
          </TabsTrigger>
          <TabsTrigger value="groups" className="flex items-center gap-2">
            <List className="h-4 w-4" />
            Groups
          </TabsTrigger>
          <TabsTrigger value="fields" className="flex items-center gap-2">
            <List className="h-4 w-4" />
            Fields
          </TabsTrigger>
          <TabsTrigger value="stats" className="flex items-center gap-2">
            <BarChart2 className="h-4 w-4" />
            Stats
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Add Subscriber Form */}
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Add New Subscriber
                  <Button variant="ghost" size="sm" onClick={() => setShowAddForm(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newSubscriber.email}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, email: e.target.value })}
                      placeholder="subscriber@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sent">Sent</Label>
                    <Input
                      id="sent"
                      type="number"
                      value={newSubscriber.sent}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, sent: parseInt(e.target.value) || 0 })}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="opens">Opens</Label>
                    <Input
                      id="opens"
                      type="number"
                      value={newSubscriber.opens}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, opens: parseInt(e.target.value) || 0 })}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clicks">Clicks</Label>
                    <Input
                      id="clicks"
                      type="number"
                      value={newSubscriber.clicks}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, clicks: parseInt(e.target.value) || 0 })}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subscribed">Subscribed Date</Label>
                    <Input
                      id="subscribed"
                      type="date"
                      value={newSubscriber.subscribed}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, subscribed: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={newSubscriber.location}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, location: e.target.value })}
                      placeholder="New York, USA"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                  <Button onClick={submitAddSubscriber} disabled={addSubscriberMutation.isPending}>
                    {addSubscriberMutation.isPending ? 'Adding...' : 'Add Subscriber'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          
          <SubscriberList searchQuery={searchQuery} showAddForm={showAddForm} onShowAddForm={setShowAddForm} />
        </TabsContent>

        <TabsContent value="groups" className="space-y-4">
          {/* Create Group Form */}
          {showCreateGroup && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Create New Group
                  <Button variant="ghost" size="sm" onClick={() => setShowCreateGroup(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="groupName">Group Name *</Label>
                  <Input
                    id="groupName"
                    value={newGroup.name}
                    onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                    placeholder="VIP Customers"
                  />
                </div>
                <div>
                  <Label htmlFor="groupDescription">Description</Label>
                  <Input
                    id="groupDescription"
                    value={newGroup.description}
                    onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                    placeholder="High-value customers who receive special offers"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateGroup(false)}>
                    Cancel
                  </Button>
                  <Button onClick={submitCreateGroup} disabled={createGroupMutation.isPending}>
                    {createGroupMutation.isPending ? 'Creating...' : 'Create Group'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          
          <SubscriberGroups />
        </TabsContent>

        <TabsContent value="fields" className="space-y-4">
          {/* Add Field Form */}
          {showAddField && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Add Custom Field
                  <Button variant="ghost" size="sm" onClick={() => setShowAddField(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="fieldName">Field Name *</Label>
                  <Input
                    id="fieldName"
                    value={newField.name}
                    onChange={(e) => setNewField({ ...newField, name: e.target.value })}
                    placeholder="Company Name"
                  />
                </div>
                <div>
                  <Label htmlFor="fieldType">Field Type</Label>
                  <select 
                    id="fieldType"
                    className="w-full p-2 border rounded"
                    value={newField.type}
                    onChange={(e) => setNewField({ ...newField, type: e.target.value })}
                  >
                    <option value="TEXT">Text</option>
                    <option value="NUMBER">Number</option>
                    <option value="DATE">Date</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="fieldTag">Tag *</Label>
                  <Input
                    id="fieldTag"
                    value={newField.tag}
                    onChange={(e) => setNewField({ ...newField, tag: e.target.value })}
                    placeholder="company_name"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowAddField(false)}>
                    Cancel
                  </Button>
                  <Button onClick={submitAddField} disabled={addFieldMutation.isPending}>
                    {addFieldMutation.isPending ? 'Adding...' : 'Add Field'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          
          <SubscriberFields />
        </TabsContent>

        <TabsContent value="stats" className="space-y-4">
          <SubscriberStats />
        </TabsContent>
      </Tabs>
    </div>
  );
}
