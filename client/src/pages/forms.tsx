import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { ChevronLeft, ChevronRight, Edit } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";

interface FormData {
  id: string;
  name: string;
  status: 'Active' | 'Inactive';
  created: string;
  lastRegistration: string;
  subscribers: number;
  popUps: number;
  conversion: number;
  preview: string;
  builtWith: string;
  enabled: boolean;
}

export function Forms() {
  const [forms] = useState<FormData[]>([
    {
      id: '1',
      name: 'Home page Subscriber Form',
      status: 'Active',
      created: '2025-03-26',
      lastRegistration: '2025-03-26',
      subscribers: 1,
      popUps: 77,
      conversion: 1.3,
      preview: 'form-preview-1',
      builtWith: 'Website',
      enabled: true
    },
    {
      id: '2',
      name: 'Newsletter Signup Form',
      status: 'Active',
      created: '2025-03-25',
      lastRegistration: '2025-03-26',
      subscribers: 24,
      popUps: 156,
      conversion: 15.4,
      preview: 'form-preview-2',
      builtWith: 'Website',
      enabled: true
    },
    {
      id: '3',
      name: 'Exit Intent Popup Form',
      status: 'Inactive',
      created: '2025-03-20',
      lastRegistration: '2025-03-24',
      subscribers: 8,
      popUps: 89,
      conversion: 9.0,
      preview: 'form-preview-3',
      builtWith: 'Website',
      enabled: false
    }
  ]);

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
          <div key={form.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex gap-6">
                  {/* Form Preview */}
                  <div className="relative">
                    <div className={`w-32 h-24 rounded-lg flex items-center justify-center ${
                      index === 0 ? 'bg-orange-400' : 
                      index === 1 ? 'bg-blue-400' : 
                      'bg-gray-400'
                    }`}>
                      <div className="bg-white rounded-sm p-2 shadow-sm">
                        <div className="w-16 h-12 bg-gray-100 rounded border flex flex-col justify-center items-center">
                          <div className="w-10 h-1 bg-gray-300 rounded mb-1"></div>
                          <div className="w-8 h-1 bg-gray-300 rounded mb-1"></div>
                          <div className="w-6 h-1 bg-gray-300 rounded"></div>
                        </div>
                      </div>
                    </div>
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

                {/* Metrics and Edit Button */}
                <div className="flex flex-col items-end gap-4">
                  {/* Metrics */}
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-1">Subscribers</div>
                      <div className="text-lg font-bold text-gray-900">{form.subscribers}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-1">Pop-ups</div>
                      <div className="text-lg font-bold text-gray-900">{form.popUps}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-500 mb-1">Conversion</div>
                      <div className="text-lg font-bold text-gray-900">{form.conversion}%</div>
                    </div>
                  </div>
                  
                  {/* Edit Button */}
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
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
                  Showing 1 to 3 of 3 results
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