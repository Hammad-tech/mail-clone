import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { ChevronLeft, ChevronRight, Edit, Loader2 } from "lucide-react";
import { useState } from "react";

interface Form {
  id: string;
  image: string;
  title: string;
  name: string;
  created: string;
  lastRegistration: string;
  subscribers: number;
  popUps: number;
  conversion: number;
  status?: 'Active' | 'Inactive';
  builtWith?: string;
  enabled?: boolean;
}

// API function to fetch forms
const fetchForms = async (): Promise<Form[]> => {
  const response = await fetch('/api/forms');
  if (!response.ok) {
    throw new Error('Failed to fetch forms');
  }
  const forms = await response.json();
  return forms.map((form: any) => ({
    ...form,
    created: form.created ? new Date(form.created).toISOString().split('T')[0] : '',
    lastRegistration: form.lastRegistration ? new Date(form.lastRegistration).toISOString().split('T')[0] : '',
    name: form.title, // Use title as name for display
    status: 'Active',
    builtWith: 'Nebula',
    enabled: true
  }));
};

export default function Forms() {
  // Fetch forms from backend
  const { data: forms = [], isLoading, error } = useQuery({
    queryKey: ['forms'],
    queryFn: fetchForms,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading forms...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-2">Error loading forms</div>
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
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Forms</h1>
              </div>

              <div className="space-y-6">
                {forms.map((form, index) => (
                  <div key={form.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden relative">
                    <div className="p-6">
                      <div className="flex items-start justify-between pr-16">
                        <div className="flex gap-6">
                          {/* Form Preview */}
                          <div className="relative">
                            {form.image ? (
                              // Show real image if available
                              <div className="w-32 h-24 rounded-lg overflow-hidden">
                                <img 
                                  src={form.image} 
                                  alt={form.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ) : (
                              // Show mock preview only if no image
                              <div className={`w-32 h-24 rounded-lg flex items-center justify-center ${
                                index === 0 ? 'bg-orange-400' : 
                                index === 1 ? 'bg-blue-400' : 
                                'bg-gray-400'
                              }`}>
                                <div className="bg-white rounded-sm p-2 shadow-sm">
                                  <div className="w-16 h-12 bg-gray-100 rounded border flex flex-col justify-center items-center">
                                    <div className="text-xs font-semibold text-gray-800 mb-1">Join Great Daily Blog</div>
                                    <div className="w-10 h-1 bg-gray-300 rounded mb-1"></div>
                                    <div className="w-8 h-1 bg-green-500 rounded text-xs text-white text-center">Subscribe</div>
                                  </div>
                                </div>
                              </div>
                            )}
                            <div className="absolute bottom-0 left-0">
                              <Badge className="bg-green-600 hover:bg-green-700 text-white text-xs">
                                Built with {form.builtWith}
                              </Badge>
                            </div>
                          </div>

                          {/* Form Details */}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant={form.status === 'Active' ? 'default' : 'secondary'} 
                                     className={form.status === 'Active' ? 'bg-green-100 text-green-800' : ''}>
                                {form.status}
                              </Badge>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{form.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                              <span>Created {form.created}</span>
                              <span>·</span>
                              <span>Last registration {form.lastRegistration}</span>
                            </div>

                            {/* Overview Toggle */}
                            <div className="flex items-center gap-2 mt-4">
                              <Switch 
                                checked={form.enabled}
                                className="data-[state=checked]:bg-green-600"
                              />
                              <span className="text-sm text-gray-600">Overview</span>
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
                              <div className="text-xs text-gray-500 mb-1">Subscribers</div>
                              <div className="text-lg font-bold text-gray-900">{form.subscribers}</div>
                            </div>
                            <div className="text-center border-l border-gray-200 pl-6">
                              <div className="text-xs text-gray-500 mb-1">Pop-ups</div>
                              <div className="text-lg font-bold text-gray-900">{form.popUps}</div>
                            </div>
                            <div className="text-center border-l border-gray-200 pl-6">
                              <div className="text-xs text-gray-500 mb-1">Conversion</div>
                              <div className="text-lg font-bold text-gray-900">{form.conversion}%</div>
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
                  Showing 1 to {forms.length} of {forms.length} results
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