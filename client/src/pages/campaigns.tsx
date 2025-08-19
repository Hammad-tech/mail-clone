import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Mail, Calendar, TrendingUp } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Campaign } from "@shared/schema";

export default function Campaigns() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(0);
  const limit = 10;

  const { data: campaigns = [], isLoading } = useQuery<Campaign[]>({
    queryKey: ["/api/campaigns", { limit, offset: page * limit }]
  });

  const deleteCampaignMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/campaigns/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign deleted",
        description: "The campaign has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete the campaign.",
        variant: "destructive",
      });
    },
  });

  const formatDate = (date: string | null) => {
    if (!date) return "Not sent";
    return new Date(date).toLocaleDateString();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "sent": return "bg-green-100 text-green-800";
      case "scheduled": return "bg-blue-100 text-blue-800";
      case "draft": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen max-h-screen flex bg-gray-100">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-y-auto">
          <Header title="Campaigns" />
          <main className="flex-1 p-6 bg-gray-50">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Skeleton className="w-20 h-14" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-3 w-1/4" />
                      </div>
                      <div className="text-right space-y-2">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-3 w-12" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </main>
        </div>
        <MobileNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <Sidebar />
      
      <div className="flex flex-col flex-1 overflow-y-auto">
        <Header title="Campaigns" />
        
        <main className="flex-1 p-6 bg-gray-50">
          
          {/* Header Actions */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Email Campaigns</h2>
              <p className="text-gray-600 mt-1">Create and manage your email marketing campaigns</p>
            </div>
            <Button className="bg-brand text-white hover:bg-brand-dark">
              <Plus className="w-4 h-4 mr-2" />
              Create Campaign
            </Button>
          </div>

          {/* Campaigns List */}
          <div className="space-y-4">
            {campaigns.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Mail className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No campaigns yet</h3>
                  <p className="text-gray-600 mb-4">Create your first email campaign to start engaging with your subscribers.</p>
                  <Button className="bg-brand text-white hover:bg-brand-dark">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Campaign
                  </Button>
                </CardContent>
              </Card>
            ) : (
              campaigns.map((campaign) => (
                <Card key={campaign.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={campaign.imageUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&h=80"} 
                        alt={campaign.title} 
                        className="w-20 h-14 object-cover rounded-lg border border-gray-200" 
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{campaign.title}</h3>
                          <Badge className={getStatusColor(campaign.status)}>
                            {campaign.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{campaign.subject}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(campaign.sentAt ? campaign.sentAt.toString() : null)}</span>
                          </div>
                          <span>•</span>
                          <span className="capitalize">{campaign.type}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600 mb-1">Performance</div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="font-semibold text-gray-900">
                              {campaign.deliveredCount}/{campaign.recipientCount || 0}
                            </div>
                            <div className="text-xs text-gray-500">Delivered</div>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {(campaign.recipientCount ?? 0) > 0 
                                ? (((campaign.openedCount ?? 0) / (campaign.recipientCount ?? 1)) * 100).toFixed(1)
                                : "0.0"
                              }%
                            </div>
                            <div className="text-xs text-gray-500">Opened</div>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {(campaign.recipientCount ?? 0) > 0 
                                ? (((campaign.clickedCount ?? 0) / (campaign.recipientCount ?? 1)) * 100).toFixed(1)
                                : "0.0"
                              }%
                            </div>
                            <div className="text-xs text-gray-500">Clicked</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-end space-x-2 mt-3">
                          <Button variant="outline" size="sm">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            View Report
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => deleteCampaignMutation.mutate(campaign.id)}
                            disabled={deleteCampaignMutation.isPending}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Pagination */}
          {campaigns.length >= limit && (
            <div className="flex items-center justify-center space-x-4 mt-8">
              <Button 
                variant="outline" 
                disabled={page === 0}
                onClick={() => setPage(p => Math.max(0, p - 1))}
              >
                Previous
              </Button>
              <span className="text-sm text-gray-600">Page {page + 1}</span>
              <Button 
                variant="outline" 
                disabled={campaigns.length < limit}
                onClick={() => setPage(p => p + 1)}
              >
                Next
              </Button>
            </div>
          )}

        </main>
      </div>

      <MobileNav />
    </div>
  );
}
