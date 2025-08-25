import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Edit, Loader2 } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";

interface Site {
  id: string;
  image: string;
  title: string;
  name: string;
  created: string;
  lastRegistration: string;
  subscribed: number;
  views: number;
  conversion: number;
  builtWith?: string;
}

// API function to fetch sites from admin config
const fetchSites = async (): Promise<Site[]> => {
  const response = await fetch('/api/admin/config');
  if (!response.ok) {
    throw new Error('Failed to fetch admin config');
  }
  const adminConfig = await response.json();
  const sites = adminConfig.sites?.individualSites || [];
  return sites.map((site: any) => ({
    ...site,
    created: site.created ? new Date(site.created).toISOString().split('T')[0] : '',
    lastRegistration: site.lastRegistration ? new Date(site.lastRegistration).toISOString().split('T')[0] : '',
    name: site.title, // Use title as name for display
    builtWith: site.builtWith || 'Website'
  }));
};

export default function Sites() {
  // Fetch sites from backend
  const { data: sites = [], isLoading, error } = useQuery({
    queryKey: ['sites'],
    queryFn: fetchSites,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading sites...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-2">Error loading sites</div>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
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
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Sites</h1>
              </div>

              <div className="space-y-6">
                {sites.map((site, index) => (
                  <div key={site.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden relative">
                    <div className="p-6">
                      <div className="flex items-start justify-between pr-16">
                        <div className="flex gap-6">
                          {/* Site Preview */}
                          <div className="relative">
                            {site.image ? (
                              // Show real image if available
                              <div className="w-32 h-24 rounded-lg overflow-hidden">
                                <img 
                                  src={site.image} 
                                  alt={site.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ) : (
                              // Show mock preview only if no image
                              <div className={`w-32 h-24 rounded-lg flex items-center justify-center ${
                                index === 0 ? 'bg-gray-900' : 'bg-blue-900'
                              }`}>
                                <div className="bg-white rounded-sm p-1 shadow-sm">
                                  <div className="w-16 h-12 bg-gray-800 rounded border flex flex-col justify-center items-center relative overflow-hidden">
                                    {/* Mock website preview */}
                                    <div className="w-full h-2 bg-orange-400 absolute top-0"></div>
                                    <div className="w-8 h-1 bg-white rounded mt-2 mb-1"></div>
                                    <div className="w-10 h-1 bg-gray-300 rounded mb-1"></div>
                                    <div className="w-6 h-1 bg-gray-300 rounded"></div>
                                  </div>
                                </div>
                              </div>
                            )}
                            <div className="absolute bottom-0 left-0">
                              <Badge className="bg-green-600 hover:bg-green-700 text-white text-xs">
                                Built with {site.builtWith}
                              </Badge>
                            </div>
                          </div>

                          {/* Site Details */}
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{site.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                              <span>Created {site.created}</span>
                              <span>·</span>
                              <span>Last registration {site.lastRegistration}</span>
                            </div>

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
                              <div className="text-xs text-gray-500 mb-1">Subscribed</div>
                              <div className="text-lg font-bold text-gray-900">{site.subscribed}</div>
                            </div>
                            <div className="text-center border-l border-gray-200 pl-6">
                              <div className="text-xs text-gray-500 mb-1">Views</div>
                              <div className="text-lg font-bold text-gray-900">{site.views}</div>
                            </div>
                            <div className="text-center border-l border-gray-200 pl-6">
                              <div className="text-xs text-gray-500 mb-1">Conversion</div>
                              <div className="text-lg font-bold text-gray-900">{site.conversion}%</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-8">
                <div className="text-sm text-gray-700">
                  Showing 1 to {sites.length} of {sites.length} results
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}