import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Search, Plus, Download, Filter, Users, List, BarChart2, Upload, X } from 'lucide-react';
import { SubscriberList } from './components/subscriber-list';
import { SubscriberGroups } from './components/subscriber-groups';
import { SubscriberFields } from './components/subscriber-fields';
import { SubscriberStats } from './components/subscriber-stats';
import { Header } from '@/components/layout/header';
import { Sidebar } from '@/components/layout/sidebar';

type TabValue = 'all' | 'groups' | 'fields' | 'stats';

export default function SubscribersPage() {
  const [activeTab, setActiveTab] = useState<TabValue>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  
  const handleTabChange = (value: string) => {
    setActiveTab(value as TabValue);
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
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subscriber
                </Button>
              </>
            )}
            {activeTab === 'groups' && (
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Create Group
              </Button>
            )}
            {activeTab === 'fields' && (
              <Button size="sm">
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
          <SubscriberList searchQuery={searchQuery} />
        </TabsContent>
        
        <TabsContent value="groups" className="space-y-4">
          <SubscriberGroups />
        </TabsContent>
        
        <TabsContent value="fields" className="space-y-4">
          <SubscriberFields />
        </TabsContent>
        
        <TabsContent value="stats" className="space-y-4">
          <SubscriberStats />
        </TabsContent>
      </Tabs>
    </div>
  );
}
