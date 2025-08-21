import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, MoreHorizontal, ChevronDown } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import type { Campaign } from "@shared/schema";

export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState("sent");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const { data: campaigns = [], isLoading } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns"],
  });

  const { data: sentCount = 1 } = useQuery<number>({
    queryKey: ["/api/campaigns/count", "sent"],
  });

  const { data: draftsCount = 0 } = useQuery<number>({
    queryKey: ["/api/campaigns/count", "drafts"],
  });

  const { data: outboxCount = 0 } = useQuery<number>({
    queryKey: ["/api/campaigns/count", "outbox"],
  });

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === "sent" ? campaign.status === "sent" : 
                     activeTab === "drafts" ? campaign.status === "draft" :
                     campaign.status === "scheduled";
    return matchesSearch && matchesTab;
  });

  const formatDate = (date: string | Date | null | undefined) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <div className="fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 ml-64 overflow-auto min-w-0">
        {/* Top header - exact MailerLite style */}
        <div className="bg-white border-b border-gray-200 px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center text-white text-sm font-bold">
                  ML
                </div>
                <div>
                  <div className="font-medium text-gray-900">Great Daily Blog</div>
                  <div className="text-xs text-gray-500">Free plan</div>
                </div>
                <Button variant="ghost" size="sm" className="p-1">
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </Button>
              </div>
              <Button variant="outline" size="sm" className="px-4 py-2">
                Upgrade
              </Button>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="p-1.5">
                <div className="grid grid-cols-3 gap-0.5">
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                  <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
                </div>
              </Button>
              <Button variant="ghost" size="sm" className="text-sm text-gray-600 px-2 flex items-center">
                <div className="w-4 h-4 bg-gray-600 rounded-full mr-1.5 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">?</span>
                </div>
                Help
              </Button>
              <Button variant="ghost" size="sm" className="relative p-1.5">
                <div className="w-4 h-4 bg-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">🔔</span>
                </div>
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></div>
              </Button>
              <div className="text-sm text-gray-600 font-medium">
                Omar Altiq
              </div>
              <div className="text-xs text-gray-500">
                pimepatricads@gmail.com
              </div>
            </div>
          </div>
        </div>

        {/* Page title */}
        <div className="px-8 py-6">
          <h1 className="text-3xl font-medium text-gray-900">Campaigns</h1>
        </div>

        {/* Main content */}
        <div className="px-8 pb-8">
          {/* Campaign tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200">
              <div className="flex space-x-0">
                <Button
                  variant="ghost"
                  className={`px-6 py-3 rounded-none border-b-2 font-medium ${
                    activeTab === "sent"
                      ? "border-green-500 text-green-600 bg-green-50"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => setActiveTab("sent")}
                >
                  Sent {sentCount}
                </Button>
                <Button
                  variant="ghost"
                  className={`px-6 py-3 rounded-none border-b-2 font-medium ${
                    activeTab === "drafts"
                      ? "border-green-500 text-green-600 bg-green-50"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => setActiveTab("drafts")}
                >
                  Drafts {draftsCount}
                </Button>
                <Button
                  variant="ghost"
                  className={`px-6 py-3 rounded-none border-b-2 font-medium ${
                    activeTab === "outbox"
                      ? "border-green-500 text-green-600 bg-green-50"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                  onClick={() => setActiveTab("outbox")}
                >
                  Outbox {outboxCount}
                </Button>
              </div>
            </div>

            {/* Campaign controls */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    Select all
                  </Button>
                  <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                    <SelectTrigger className="w-24">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="regular">Regular</SelectItem>
                      <SelectItem value="automation">Automation</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm" className="flex items-center space-x-2">
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                  </Button>
                </div>

                <div className="flex items-center space-x-4">
                  <Select defaultValue="name">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Campaign name" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Campaign name</SelectItem>
                      <SelectItem value="date">Date created</SelectItem>
                      <SelectItem value="status">Status</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search campaigns"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button className="w-4 h-4 bg-gray-100 hover:bg-gray-200 border-0 p-2">
                    <Search className="w-4 h-4 text-gray-600" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Campaign list */}
            <div className="p-6">
              {isLoading ? (
                <div className="text-center py-12">Loading campaigns...</div>
              ) : filteredCampaigns.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No campaigns found
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredCampaigns.map((campaign) => (
                    <div key={campaign.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={campaign.imageUrl || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80"}
                          alt={campaign.title}
                          className="w-[120px] h-[80px] object-cover rounded border border-gray-200"
                        />
                        <div>
                          <h3 className="font-medium text-gray-900 text-lg mb-1">{campaign.title}</h3>
                          <div className="text-sm text-gray-500 mb-2">
                            <span className="capitalize">{campaign.type}</span>
                            <span className="mx-2">•</span>
                            <span>Sent {formatDate(campaign.sentAt || campaign.createdAt)}</span>
                          </div>
                          <Button variant="outline" size="sm" className="px-3 py-1 text-xs">
                            View report
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <div className="text-sm text-gray-500 mb-1">Recipients</div>
                          <div className="font-medium text-gray-900">
                            {(campaign.recipientCount || 19123).toLocaleString()}
                          </div>
                        </div>
                        <div className="border-l border-green-400 h-12 w-0.5"></div>
                        <div className="text-center">
                          <div className="text-sm text-gray-500 mb-1">Opened</div>
                          <div className="font-medium text-gray-900">
                            6.19%
                          </div>
                        </div>
                        <div className="border-l border-blue-400 h-12 w-0.5"></div>
                        <div className="text-center">
                          <div className="text-sm text-gray-500 mb-1">Clicked</div>
                          <div className="font-medium text-gray-900">
                            0.2%
                          </div>
                        </div>
                        <div className="border-l border-purple-400 h-12 w-0.5"></div>
                        <div className="text-center">
                          <div className="text-sm text-gray-500 mb-1">CTOR</div>
                          <div className="font-medium text-gray-900">
                            3.29%
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="flex items-center space-x-1 ml-8">
                          <span>More</span>
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  Showing 1 to 1 of 1 results
                </div>
                <div className="flex items-center space-x-4">
                  <Button variant="ghost" size="sm" disabled className="text-gray-400">
                    Previous
                  </Button>
                  <Button variant="ghost" size="sm" disabled className="text-gray-400">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}