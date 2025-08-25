import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit, Search, Filter, Settings, Loader2 } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";

interface AutomationData {
  id: string;
  image?: string;
  name: string;
  status: 'Active' | 'Inactive';
  created: string;
  description: string;
  trigger: string;
  sent: number;
  opened: string;
  clicked: string;
  preview?: string;
}

// API function to fetch automations from admin config
const fetchAutomations = async (): Promise<AutomationData[]> => {
  const response = await fetch('/api/admin/config');
  if (!response.ok) {
    throw new Error('Failed to fetch admin config');
  }
  const adminConfig = await response.json();
  const automations = adminConfig.automations?.individualAutomations || [];
  return automations.map((automation: any) => ({
    ...automation,
    created: automation.created ? new Date(automation.created).toISOString().split('T')[0] : '',
    preview: `workflow-${automation.id}`
  }));
};

export function Automations() {
  const [activeTab, setActiveTab] = useState<'workflows' | 'drafts'>('workflows');
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch automations from admin config
  const { data: automations = [], isLoading, error } = useQuery({
    queryKey: ['automations'],
    queryFn: fetchAutomations,
  });

  const workflows = automations;
  const drafts: AutomationData[] = [];

  const currentData = activeTab === 'workflows' ? workflows : drafts;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading automations...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-600">Failed to load automations</div>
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
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Automations</h1>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  New automation
                </Button>
              </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('workflows')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'workflows'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Workflows <span className="ml-1 text-xs bg-gray-100 px-1 rounded">2</span>
          </button>
          <button
            onClick={() => setActiveTab('drafts')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'drafts'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Drafts <span className="ml-1 text-xs bg-gray-100 px-1 rounded">0</span>
          </button>
        </nav>
      </div>

      {/* Filter Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            Select all
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-1" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-1" />
            All
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search automation"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64 h-8"
            />
          </div>
          <Select defaultValue="date-created">
            <SelectTrigger className="w-40 h-8">
              <SelectValue placeholder="Date created" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date-created">Date created</SelectItem>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="status">Status</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Automation List */}
      <div className="space-y-4">
        {currentData.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No {activeTab} found
          </div>
        ) : (
          currentData.map((automation, index) => (
            <div key={automation.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden relative">
              <div className="p-6">
                <div className="flex items-start justify-between pr-16">
                  <div className="flex gap-6">
                    {/* Automation Preview */}
                    <div className="relative">
                      <div className={`w-32 h-24 rounded-lg flex items-center justify-center ${
                        index === 0 ? 'bg-gray-900' : 'bg-blue-200'
                      }`}>
                        <div className="bg-white rounded-sm p-1 shadow-sm">
                          <div className={`w-16 h-12 ${index === 0 ? 'bg-gray-800' : 'bg-blue-100'} rounded border flex flex-col justify-center items-center relative overflow-hidden`}>
                            {index === 0 ? (
                              <>
                                <div className="w-full h-2 bg-orange-400 absolute top-0"></div>
                                <div className="w-8 h-1 bg-white rounded mt-2 mb-1"></div>
                                <div className="w-10 h-1 bg-gray-300 rounded mb-1"></div>
                              </>
                            ) : (
                              <>
                                <div className="w-10 h-1 bg-blue-400 rounded mb-1 mt-2"></div>
                                <div className="w-8 h-1 bg-gray-400 rounded mb-1"></div>
                                <div className="w-6 h-1 bg-gray-400 rounded"></div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Automation Details */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                          {automation.status}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{automation.name}</h3>
                      <div className="text-sm text-gray-500 mb-4">
                        Created {automation.created}
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        {automation.description}
                      </p>

                      {/* Overview Button */}
                      <div className="mt-4">
                        <Button variant="outline" size="sm">
                          Overview
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Edit Button and Metrics */}
                  <div className="absolute top-4 right-12 flex flex-col items-end gap-4">
                    <Button variant="outline" size="sm" className="h-6 px-2 text-xs">
                      Edit
                    </Button>
                    
                    {/* Metrics with dividers */}
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <div className="text-xs text-gray-500 mb-1">Sent</div>
                        <div className="text-lg font-bold text-gray-900">{automation.sent}</div>
                      </div>
                      <div className="text-center border-l border-gray-200 pl-6">
                        <div className="text-xs text-gray-500 mb-1">Opened</div>
                        <div className="text-lg font-bold text-gray-900">{automation.opened}</div>
                      </div>
                      <div className="text-center border-l border-gray-200 pl-6">
                        <div className="text-xs text-gray-500 mb-1">Clicked</div>
                        <div className="text-lg font-bold text-gray-900">{automation.clicked}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}