import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, MoreHorizontal, ChevronDown } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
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
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        {/* Top header - exact MailerLite style */}
        <Header />

        {/* Page title and tabs */}
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-medium text-gray-900 mb-6">Campaigns</h1>
          
          {/* Campaign tabs - directly below title */}
          <div className="border-b border-gray-200">
            <div className="flex space-x-0">
              <Button
                variant="ghost"
                className={`px-4 sm:px-6 py-3 rounded-none border-b-2 font-medium text-sm sm:text-base ${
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
                className={`px-4 sm:px-6 py-3 rounded-none border-b-2 font-medium text-sm sm:text-base ${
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
                className={`px-4 sm:px-6 py-3 rounded-none border-b-2 font-medium text-sm sm:text-base ${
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
        </div>

        {/* Main content - centered with equal margins */}
        <div className="px-4 sm:px-6 lg:px-8 pb-8 max-w-7xl mx-auto">
          {/* Campaign content */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">

            {/* Campaign controls */}
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    Select all
                  </Button>
                  <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                    <SelectTrigger className="w-20 sm:w-24">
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
                    <span className="hidden sm:inline">Filter</span>
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                  <Select defaultValue="name">
                    <SelectTrigger className="w-32 sm:w-40">
                      <SelectValue placeholder="Campaign name" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="name">Campaign name</SelectItem>
                      <SelectItem value="date">Date created</SelectItem>
                      <SelectItem value="status">Status</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="relative flex-1 min-w-0 sm:flex-none">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search campaigns"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-full sm:w-64"
                    />
                  </div>
                  <Button className="w-8 h-8 bg-gray-100 hover:bg-gray-200 border-0 p-2 flex-shrink-0">
                    <Search className="w-4 h-4 text-gray-600" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Campaign list */}
            <div className="p-4 sm:p-6">
              {isLoading ? (
                <div className="text-center py-12">Loading campaigns...</div>
              ) : filteredCampaigns.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No campaigns found
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {filteredCampaigns.map((campaign) => (
                    <div key={campaign.id} className="relative flex flex-col lg:flex-row lg:items-center justify-between p-4 border border-gray-200 rounded-lg gap-4">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                        <img
                          src={campaign.imageUrl || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80"}
                          alt={campaign.title}
                          className="w-full sm:w-[120px] h-[80px] object-cover rounded border border-gray-200"
                        />
                        <div className="w-full sm:w-auto">
                          <h3 className="font-medium text-gray-900 text-lg mb-1">{campaign.title}</h3>
                          <div className="text-sm text-gray-500 mb-2">
                            <span className="capitalize">{campaign.type}</span>
                            <span className="mx-2">•</span>
                            <span>Sent {formatDate(campaign.sentAt || campaign.createdAt)}</span>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="px-4 py-2 text-sm bg-blue-50 hover:bg-blue-100 border-blue-300 text-blue-700 font-medium"
                            onClick={() => window.location.href = `/campaign-report/${campaign.id}`}
                          >
                            📊 View Report
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 sm:gap-6 lg:gap-8">
                        <div className="text-center min-w-0">
                          <div className="text-xs sm:text-sm text-gray-500 mb-1">Recipients</div>
                          <div className="font-medium text-gray-900 text-sm sm:text-base">
                            {(campaign.recipientCount || 19123).toLocaleString()}
                          </div>
                        </div>
                        <div className="hidden sm:block border-l border-green-400 h-12 w-0.5"></div>
                        <div className="text-center min-w-0">
                          <div className="text-xs sm:text-sm text-gray-500 mb-1">Opened</div>
                          <div className="font-medium text-gray-900 text-sm sm:text-base">
                            {((campaign.openedCount || 1184) / (campaign.recipientCount || 19123) * 100).toFixed(2)}%
                          </div>
                        </div>
                        <div className="hidden sm:block border-l border-blue-400 h-12 w-0.5"></div>
                        <div className="text-center min-w-0">
                          <div className="text-xs sm:text-sm text-gray-500 mb-1">Clicked</div>
                          <div className="font-medium text-gray-900 text-sm sm:text-base">
                            {((campaign.clickedCount || 39) / (campaign.recipientCount || 19123) * 100).toFixed(2)}%
                          </div>
                        </div>
                        <div className="hidden sm:block border-l border-purple-400 h-12 w-0.5"></div>
                        <div className="text-center min-w-0">
                          <div className="text-xs sm:text-sm text-gray-500 mb-1">CTOR</div>
                          <div className="font-medium text-gray-900 text-sm sm:text-base">
                            {(campaign.openedCount || 1184) > 0 ? (((campaign.clickedCount || 39) / (campaign.openedCount || 1184)) * 100).toFixed(2) : 0}%
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="flex items-center space-x-1 bg-gray-100 hover:bg-gray-200 border-gray-300 absolute top-2 right-2 px-1 py-0.5 text-xs h-6">
                          <span className="text-xs">More</span>
                          <ChevronDown className="w-2.5 h-2.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row items-center justify-between mt-8 pt-6 border-t border-gray-200 gap-4">
                <div className="text-xs sm:text-sm text-gray-500">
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