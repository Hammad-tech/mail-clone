import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ChevronDown, 
  Search, 
  Filter,
  Users,
  Plus,
  MoreHorizontal,
  Eye,
  Calendar,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

type TabType = "all" | "segments" | "groups" | "fields" | "stats" | "cleanup" | "history";

interface SubscriberData {
  id: string;
  email: string;
  sent: number;
  opens: number;
  clicks: number;
  subscribed: string;
  location?: string;
}

interface GroupData {
  id: string;
  name: string;
  description: string;
  subscriberCount: number;
  openRate: number;
  clickRate: number;
  createdAt: string;
}

interface FieldData {
  id: string;
  name: string;
  type: string;
  tag: string;
  actions: string;
}

interface StatsData {
  avgOpenRate: string;
  avgClickRate: string;
  newSubscribers: string;
  avgUnsubscribes: number;
  listGrowth: Array<{ month: string; value: number }>;
  engagementStats: Array<{ label: string; percentage: number; color: string }>;
  readingEnvironment: Array<{ label: string; percentage: number; color: string }>;
  topDomains: Array<{ domain: string; count: number; percentage: string }>;
  topEmailClients: Array<{ client: string; count: number; percentage: string }>;
}

export default function SubscribersPage() {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [showingFilter, setShowingFilter] = useState("Active");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubscribers, setSelectedSubscribers] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch subscriber data based on active tab
  const { data: subscribersData, isLoading: subscribersLoading } = useQuery({
    queryKey: ["/api/subscribers", activeTab, showingFilter, searchTerm, currentPage],
    enabled: activeTab === "all",
  }) as { data: { data: SubscriberData[] } | undefined; isLoading: boolean };

  const { data: segmentsData, isLoading: segmentsLoading } = useQuery({
    queryKey: ["/api/segments"],
    enabled: activeTab === "segments",
  }) as { data: any[] | undefined; isLoading: boolean };

  const { data: groupsData, isLoading: groupsLoading } = useQuery({
    queryKey: ["/api/groups"],
    enabled: activeTab === "groups",
  }) as { data: GroupData[] | undefined; isLoading: boolean };

  const { data: fieldsData, isLoading: fieldsLoading } = useQuery({
    queryKey: ["/api/subscriber-fields"],
    enabled: activeTab === "fields",
  }) as { data: FieldData[] | undefined; isLoading: boolean };

  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/subscriber-stats"],
    enabled: activeTab === "stats",
  }) as { data: StatsData | undefined; isLoading: boolean };

  const { data: cleanupData, isLoading: cleanupLoading } = useQuery({
    queryKey: ["/api/subscribers/cleanup"],
    enabled: activeTab === "cleanup",
  }) as { data: { count: number } | undefined; isLoading: boolean };

  const { data: historyData, isLoading: historyLoading } = useQuery({
    queryKey: ["/api/subscriber-history"],
    enabled: activeTab === "history",
  }) as { data: any[] | undefined; isLoading: boolean };

  const { data: subscriberCount } = useQuery({
    queryKey: ["/api/subscribers/count"],
  }) as { data: { count: string } | undefined };

  const tabs = [
    { id: "all", label: "All subscribers", count: subscriberCount?.count },
    { id: "segments", label: "Segments" },
    { id: "groups", label: "Groups" },
    { id: "fields", label: "Fields" },
    { id: "stats", label: "Stats" },
    { id: "cleanup", label: "Clean up inactive" },
    { id: "history", label: "History" },
  ];

  const handleSelectSubscriber = (subscriberId: string, checked: boolean) => {
    setSelectedSubscribers(prev => 
      checked 
        ? [...prev, subscriberId]
        : prev.filter(id => id !== subscriberId)
    );
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked && subscribersData?.data && Array.isArray(subscribersData.data)) {
      setSelectedSubscribers(subscribersData.data.map((s: SubscriberData) => s.id));
    } else {
      setSelectedSubscribers([]);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "all":
        return renderAllSubscribers();
      case "segments":
        return renderSegments();
      case "groups":
        return renderGroups();
      case "fields":
        return renderFields();
      case "stats":
        return renderStats();
      case "cleanup":
        return renderCleanup();
      case "history":
        return renderHistory();
      default:
        return null;
    }
  };

  const renderAllSubscribers = () => (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Select value="filter" onValueChange={() => {}}>
            <SelectTrigger className="w-[200px] h-8">
              <SelectValue placeholder="Choose a filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="filter">Choose a filter</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Subscriber Count and Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Showing <span className="font-medium">{showingFilter}</span> subscribers
          </div>
          <div className="text-2xl font-bold">
            {subscriberCount?.count || "0"}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by email, name, or campaign"
              className="pl-10 w-64 h-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Actions Row */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
        <Select value="actions" onValueChange={() => {}}>
          <SelectTrigger className="w-[120px] h-8">
            <SelectValue placeholder="Actions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="actions">Actions</SelectItem>
          </SelectContent>
        </Select>

        <Select value="columns" onValueChange={() => {}}>
          <SelectTrigger className="w-[140px] h-8">
            <SelectValue placeholder="Toggle columns" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="columns">Toggle columns</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Subscribers Table */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
          <div className="grid grid-cols-12 items-center text-xs font-medium text-gray-500 uppercase tracking-wider">
            <div className="col-span-1">
              <Checkbox 
                checked={selectedSubscribers.length > 0}
                onCheckedChange={(checked) => handleSelectAll(!!checked)}
              />
            </div>
            <div className="col-span-4">Subscriber</div>
            <div className="col-span-1 text-center">Sent</div>
            <div className="col-span-1 text-center">Opens</div>
            <div className="col-span-1 text-center">Clicks</div>
            <div className="col-span-2">
              <div className="flex items-center gap-1">
                Subscribed
                <ChevronDown className="h-3 w-3" />
              </div>
            </div>
            <div className="col-span-2">Location</div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {subscribersLoading ? (
            <div className="px-4 py-8 text-center text-gray-500">Loading subscribers...</div>
          ) : subscribersData?.data && Array.isArray(subscribersData.data) && subscribersData.data.length > 0 ? (
            subscribersData.data.map((subscriber: SubscriberData) => (
              <div key={subscriber.id} className="px-4 py-3 hover:bg-gray-50">
                <div className="grid grid-cols-12 items-center">
                  <div className="col-span-1">
                    <Checkbox 
                      checked={selectedSubscribers.includes(subscriber.id)}
                      onCheckedChange={(checked) => handleSelectSubscriber(subscriber.id, !!checked)}
                    />
                  </div>
                  <div className="col-span-4">
                    <div className="text-sm text-green-600 hover:text-green-800 cursor-pointer">
                      {subscriber.email}
                    </div>
                  </div>
                  <div className="col-span-1 text-center text-sm text-gray-900">
                    {subscriber.sent}
                  </div>
                  <div className="col-span-1 text-center text-sm text-gray-900">
                    {subscriber.opens}
                  </div>
                  <div className="col-span-1 text-center text-sm text-gray-900">
                    {subscriber.clicks}
                  </div>
                  <div className="col-span-2 text-sm text-gray-600">
                    {subscriber.subscribed}
                  </div>
                  <div className="col-span-2 text-sm text-gray-600">
                    {subscriber.location || ""}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-4 py-8 text-center text-gray-500">No subscribers found</div>
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Showing 1 to 50 of {subscriberCount?.count || 0} results
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  const renderSegments = () => (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="text-center space-y-4 max-w-md">
        <h2 className="text-xl font-semibold text-gray-900">You don't have any segments</h2>
        <p className="text-gray-600">
          Segments are dynamic lists of your subscribers based on their attributes and behaviors.
        </p>
        <Button className="bg-green-600 hover:bg-green-700 text-white">
          Create segment
        </Button>
      </div>
    </div>
  );

  const renderGroups = () => (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            Select all
          </Button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search group"
              className="pl-10 w-64 h-8"
            />
          </div>
          <Select defaultValue="date">
            <SelectTrigger className="w-[120px] h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date created</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Groups List */}
      <div className="space-y-4">
        {groupsLoading ? (
          <div className="text-center py-8 text-gray-500">Loading groups...</div>
        ) : groupsData && groupsData.length > 0 ? (
          groupsData.map((group: GroupData) => (
            <div key={group.id} className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Checkbox />
                    <h3 className="font-semibold text-gray-900">{group.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">Created {group.createdAt}</p>
                  <Button variant="outline" size="sm">
                    View group
                  </Button>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Subscribers</div>
                    <div className="text-lg font-semibold">{group.subscriberCount}</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Open rate</span>
                      <span className="font-medium">{group.openRate}%</span>
                    </div>
                    <div className="w-16 h-1 bg-gray-200 rounded-full">
                      <div 
                        className="h-1 bg-gray-400 rounded-full" 
                        style={{ width: `${group.openRate}%` }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Click rate</span>
                      <span className="font-medium">{group.clickRate}%</span>
                    </div>
                    <div className="w-16 h-1 bg-gray-200 rounded-full">
                      <div 
                        className="h-1 bg-gray-400 rounded-full" 
                        style={{ width: `${group.clickRate}%` }}
                      />
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                    More
                  </Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">No groups found</div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Showing 1 to 2 of 2 results
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  );

  const renderFields = () => (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            Select all
          </Button>
          <Select defaultValue="field-name">
            <SelectTrigger className="w-[120px] h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="field-name">Field name</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Fields Table */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
          <div className="grid grid-cols-12 items-center text-xs font-medium text-gray-500 uppercase tracking-wider">
            <div className="col-span-3">Name</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-3">Tag</div>
            <div className="col-span-4">Actions</div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {fieldsLoading ? (
            <div className="px-4 py-8 text-center text-gray-500">Loading fields...</div>
          ) : fieldsData && fieldsData.length > 0 ? (
            fieldsData.map((field: FieldData) => (
              <div key={field.id} className="px-4 py-3 hover:bg-gray-50">
                <div className="grid grid-cols-12 items-center">
                  <div className="col-span-3 text-sm font-medium text-gray-900">
                    {field.name}
                  </div>
                  <div className="col-span-2">
                    <Badge variant="secondary" className="text-xs">
                      {field.type}
                    </Badge>
                  </div>
                  <div className="col-span-3">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-700">
                      {field.tag}
                    </code>
                  </div>
                  <div className="col-span-4 text-sm text-gray-600">
                    {field.actions}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-4 py-8 text-center text-gray-500">No fields found</div>
          )}
        </div>
      </div>
    </div>
  );

  const renderStats = () => (
    <div className="space-y-8">
      {/* Showing Selector */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700">Showing</span>
        <Select defaultValue="all-subscribers">
          <SelectTrigger className="w-[160px] h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-subscribers">All Subscribers</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics with dividers */}
      <div className="grid grid-cols-4 divide-x divide-gray-200 bg-white border border-gray-200 rounded-lg">
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg open rate</div>
          <div className="text-2xl font-bold text-gray-900">7.21%</div>
        </div>
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg click rate</div>
          <div className="text-2xl font-bold text-gray-900">0.25%</div>
        </div>
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg new subscribers</div>
          <div className="text-2xl font-bold text-gray-900">25,713</div>
          <div className="text-xs text-gray-500">per month</div>
        </div>
        <div className="px-6 py-4">
          <div className="text-sm text-gray-600 mb-1">Avg unsubscribes</div>
          <div className="text-2xl font-bold text-gray-900">32</div>
          <div className="text-xs text-gray-500">per month</div>
        </div>
      </div>

      {/* List Growth Chart with better proportions */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">List growth</h3>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-end justify-between h-80 gap-6 mb-4">
            {["March", "April", "May", "June", "July", "August"].map((month, index) => {
              const heights = ["240px", "240px", "240px", "240px", "220px", "230px"];
              return (
                <div key={month} className="flex flex-col items-center">
                  <div className="relative">
                    {index === 4 && (
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        Subscribers 15,524
                      </div>
                    )}
                    <div 
                      className="w-12 bg-green-500 rounded-t-sm" 
                      style={{ height: heights[index] }} 
                    />
                  </div>
                  <div className="text-xs text-gray-600 mt-2">{month}</div>
                  <div className="text-xs text-gray-500">2025</div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-xs text-gray-500 border-t pt-2">
            <span>0</span>
            <span>5k</span>
            <span>10k</span>
            <span>15k</span>
            <span>20k</span>
          </div>
        </div>
      </div>

      {/* Engagement and Environment Stats */}
      <div className="grid grid-cols-2 gap-8">
        {/* Subscriber Engagement - Proper donut chart */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscriber engagement</h3>
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#e5e7eb"
                  strokeWidth="20"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#9ca3af"
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={`${7.21 * 2.51} ${(92.79) * 2.51}`}
                  strokeDashoffset="0"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#d1d5db"
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={`${92.79 * 2.51} ${7.21 * 2.51}`}
                  strokeDashoffset={`-${7.21 * 2.51}`}
                />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                <span className="text-sm">Read never</span>
                <span className="text-sm font-medium">92.79%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <span className="text-sm">Read sometimes</span>
                <span className="text-sm font-medium">0%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                <span className="text-sm">Read often</span>
                <span className="text-sm font-medium">7.21%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reading Environment - Proper donut chart */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reading environment</h3>
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#e5e7eb"
                  strokeWidth="20"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#059669"
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={`${95.72 * 2.51} ${4.28 * 2.51}`}
                  strokeDashoffset="0"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#10b981"
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={`${3.66 * 2.51} ${96.34 * 2.51}`}
                  strokeDashoffset={`-${95.72 * 2.51}`}
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#6ee7b7"
                  strokeWidth="20"
                  fill="transparent"
                  strokeDasharray={`${0.62 * 2.51} ${99.38 * 2.51}`}
                  strokeDashoffset={`-${(95.72 + 3.66) * 2.51}`}
                />
              </svg>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-700"></div>
                <span className="text-sm">Webmail</span>
                <span className="text-sm font-medium">95.72%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-sm">Desktop</span>
                <span className="text-sm font-medium">3.66%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-300"></div>
                <span className="text-sm">Mobile</span>
                <span className="text-sm font-medium">0.62%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Domain and Client Stats */}
      <div className="grid grid-cols-2 gap-8">
        {/* Top Domains */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top domains</h3>
          <div className="space-y-3">
            {[
              { domain: "gmail.com", count: 12336, percentage: "47.98%" },
              { domain: "yahoo.com", count: 6722, percentage: "26.14%" },
              { domain: "aol.com", count: 2375, percentage: "9.24%" },
              { domain: "hotmail.com", count: 1694, percentage: "6.59%" },
              { domain: "comcast.net", count: 198, percentage: "0.77%" }
            ].map((item) => (
              <div key={item.domain} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{item.domain}</span>
                  <span className="text-xs text-gray-500">↑ {item.count}</span>
                </div>
                <span className="text-sm font-medium">{item.percentage}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Email Clients */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top email clients</h3>
          <div className="space-y-3">
            {[
              { client: "Unknown", count: 768, percentage: "68.51%" },
              { client: "Gmail Image Proxy", count: 296, percentage: "26.4%" },
              { client: "Chrome", count: 29, percentage: "2.59%" },
              { client: "Yahoo! Mail Proxy", count: 7, percentage: "0.62%" },
              { client: "Internet Explorer", count: 6, percentage: "0.54%" }
            ].map((item) => (
              <div key={item.client} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{item.client}</span>
                  <span className="text-xs text-gray-500">↑ {item.count}</span>
                </div>
                <span className="text-sm font-medium">{item.percentage}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCleanup = () => (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Clean up inactive</h2>
        
        <div className="prose text-gray-600 space-y-4 mb-8">
          <p>
            Inactive subscribers are people who have either never opened an email from you or have previously opened an email from you BUT haven't opened one in 
            more than 6 months (or the specified duration you set). You can change the time period or the number of sent emails using the <strong>Time inactive</strong> and <strong>Emails sent</strong> 
            options.
          </p>
          
          <p>
            Before you unsubscribe your inactive subscribers, you can try a <strong>win-back</strong> campaign. For those that remain inactive, we highly recommend that you remove 
            these email addresses to maintain healthy deliverability and optimal performance.
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-2">This list contains inactive subscribers</div>
              <div className="text-3xl font-bold">0</div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Unsubscribe inactive
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center gap-4">
            <Select defaultValue="inactive-6">
              <SelectTrigger className="w-[180px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inactive-6">Inactive for last 6 month</SelectItem>
              </SelectContent>
            </Select>
            
            <Select defaultValue="sent-10">
              <SelectTrigger className="w-[160px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sent-10">Sent more than 10 email</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table Headers */}
        <div className="mt-8">
          <div className="bg-gray-50 px-4 py-3 border border-gray-200 rounded-t-lg">
            <div className="grid grid-cols-12 items-center text-xs font-medium text-gray-500 uppercase tracking-wider">
              <div className="col-span-1">
                <Checkbox />
              </div>
              <div className="col-span-3">Email</div>
              <div className="col-span-2">
                <div className="flex items-center gap-1">
                  Sent
                  <ChevronDown className="h-3 w-3" />
                </div>
              </div>
              <div className="col-span-2">Opened</div>
              <div className="col-span-2">Clicked</div>
              <div className="col-span-2">Subscribed</div>
            </div>
          </div>
          
          <div className="border-l border-r border-b border-gray-200 rounded-b-lg">
            <div className="px-4 py-8 text-center text-gray-500">
              No subscribers found.
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-700">
            Showing 0 to 0 of 0 results
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6">
      {/* Import History List */}
      <div className="space-y-4">
        {historyLoading ? (
          <div className="text-center py-8 text-gray-500">Loading history...</div>
        ) : historyData && historyData.length > 0 ? (
          historyData.map((item: any) => (
            <div key={item.id} className="flex items-center justify-between py-4 border-b border-gray-200 last:border-b-0">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <div>
                  <div className="font-medium text-gray-900">{item.fileName}</div>
                  <div className="text-sm text-gray-500">
                    <Calendar className="inline h-3 w-3 mr-1" />
                    Imported {item.importedAt}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="text-right">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Users className="h-3 w-3" />
                    Subscribers
                  </div>
                  <div className="font-semibold">{item.totalSubscribers}</div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Plus className="h-3 w-3" />
                    Subscribers added
                  </div>
                  <div className="font-semibold">{item.subscribersAdded}</div>
                </div>
                
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-1" />
                  View
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">No import history found</div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Showing 1 to 3 of 3 results
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  );

  const getActionButton = () => {
    switch (activeTab) {
      case "segments":
        return (
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            Create segment
          </Button>
        );
      case "groups":
        return (
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            Create group
          </Button>
        );
      case "fields":
        return (
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            Create field
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Header />
        
        <main className="flex-1 px-6 py-6">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Subscribers</h1>
              {getActionButton()}
            </div>
            
            {/* Tabs Navigation */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={cn(
                      "py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap",
                      activeTab === tab.id
                        ? "border-green-500 text-green-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    )}
                  >
                    {tab.label}
                    {tab.count && (
                      <span className="ml-2 text-xs text-gray-400">
                        ({tab.count})
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>
          
          {/* Tab Content */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6">
              {renderTabContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}