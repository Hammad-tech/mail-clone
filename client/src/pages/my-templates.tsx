import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { 
  Plus, 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  FileText, 
  Mail,
  Globe,
  Eye,
  Edit,
  Copy,
  Trash2,
  AlertCircle
} from "lucide-react";

interface Template {
  id: string;
  name: string;
  type: "campaign" | "landing";
  category: string;
  lastModified: string;
  thumbnail?: string;
  isActive: boolean;
}

const TemplateCard = ({ template, onView, onEdit, onCopy, onDelete }: {
  template: Template;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onCopy: (id: string) => void;
  onDelete: (id: string) => void;
}) => (
  <div className="bg-white border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
    {/* Thumbnail */}
    <div className="h-32 bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
      {template.thumbnail ? (
        <img 
          src={template.thumbnail} 
          alt={template.name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="text-center">
          <div className="w-12 h-12 bg-gray-200 rounded-lg mx-auto mb-2 flex items-center justify-center">
            {template.type === "campaign" ? (
              <Mail className="h-6 w-6 text-gray-400" />
            ) : (
              <Globe className="h-6 w-6 text-gray-400" />
            )}
          </div>
          <p className="text-xs text-gray-500">{template.type}</p>
        </div>
      )}
    </div>

    {/* Content */}
    <div className="p-4">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-medium text-gray-900 truncate">{template.name}</h3>
        <span className={`px-2 py-1 text-xs rounded-full ${
          template.isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {template.isActive ? 'Active' : 'Draft'}
        </span>
      </div>
      
      <p className="text-sm text-gray-500 mb-3">{template.category}</p>
      <p className="text-xs text-gray-400 mb-3">Modified {template.lastModified}</p>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => onView(template.id)}
          className="flex-1 h-8"
        >
          <Eye className="h-3 w-3 mr-1" />
          View
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => onEdit(template.id)}
          className="h-8 w-8 p-0"
        >
          <Edit className="h-3 w-3" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => onCopy(template.id)}
          className="h-8 w-8 p-0"
        >
          <Copy className="h-3 w-3" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => onDelete(template.id)}
          className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  </div>
);

export default function MyTemplatesPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  // Sample templates data
  const templates: Template[] = [
    {
      id: "1",
      name: "Newsletter Template",
      type: "campaign",
      category: "Newsletter",
      lastModified: "2 days ago",
      isActive: true
    },
    {
      id: "2",
      name: "Welcome Series",
      type: "campaign",
      category: "Automation",
      lastModified: "1 week ago",
      isActive: true
    },
    {
      id: "3",
      name: "Product Launch",
      type: "campaign",
      category: "Promotional",
      lastModified: "3 days ago",
      isActive: false
    },
    {
      id: "4",
      name: "Landing Page Template",
      type: "landing",
      category: "Lead Generation",
      lastModified: "5 days ago",
      isActive: true
    }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(search.toLowerCase()) ||
                         template.category.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === "all" || template.type === activeTab;
    return matchesSearch && matchesTab;
  });

  const handleView = (id: string) => {
    console.log("View template:", id);
  };

  const handleEdit = (id: string) => {
    console.log("Edit template:", id);
  };

  const handleCopy = (id: string) => {
    console.log("Copy template:", id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete template:", id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 lg:block hidden">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
          {/* Header */}
          <Header />

          {/* Page content */}
          <div className="pl-8 pr-6 py-6">
            <div className="text-sm text-gray-500 mb-2">
              My templates
            </div>
            <h1 className="text-3xl font-semibold mb-6">My templates</h1>

            {/* Warning Banner */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="text-sm font-medium text-orange-800">
                      Predefined templates are not available in Free plan.
                    </p>
                    <p className="text-xs text-orange-700 mt-1">
                      Upgrade to access our library of professional email templates.
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="border-orange-300 text-orange-700 hover:bg-orange-100">
                  Upgrade
                </Button>
              </div>
            </div>

            {/* Controls */}
            <div className="bg-white border rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Create Template
                  </Button>
                  
                  <Button variant="outline" size="sm">
                    Import Template
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search templates..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm w-64"
                    />
                  </div>

                  <div className="flex border border-gray-300 rounded-md">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className="rounded-r-none border-r"
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className="rounded-l-none"
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "all"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveTab("campaign")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "campaign"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Campaign
                </button>
                <button
                  onClick={() => setActiveTab("landing")}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "landing"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Landing page
                </button>
              </nav>
            </div>

            {/* Templates Grid/List */}
            {filteredTemplates.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <FileText className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
                <p className="text-gray-500 mb-4">
                  {search ? "Try adjusting your search terms" : "Get started by creating your first template"}
                </p>
                {!search && (
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
                  </Button>
                )}
              </div>
            ) : (
              <>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTemplates.map((template) => (
                      <TemplateCard
                        key={template.id}
                        template={template}
                        onView={handleView}
                        onEdit={handleEdit}
                        onCopy={handleCopy}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border rounded-lg overflow-hidden">
                    <div className="space-y-1">
                      {filteredTemplates.map((template) => (
                        <div key={template.id} className="flex items-center justify-between p-4 hover:bg-gray-50 border-b last:border-b-0">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                              {template.type === "campaign" ? (
                                <Mail className="h-5 w-5 text-gray-400" />
                              ) : (
                                <Globe className="h-5 w-5 text-gray-400" />
                              )}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{template.name}</h3>
                              <p className="text-sm text-gray-500">{template.category}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500">{template.lastModified}</span>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              template.isActive 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {template.isActive ? 'Active' : 'Draft'}
                            </span>
                            
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="sm" onClick={() => handleView(template.id)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleEdit(template.id)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleCopy(template.id)}>
                                <Copy className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => handleDelete(template.id)} className="text-red-600">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Show</span>
                    <select className="border border-gray-300 rounded-md px-2 py-1 text-sm">
                      <option>12</option>
                      <option>24</option>
                      <option>48</option>
                    </select>
                    <span className="text-sm text-gray-600">of {filteredTemplates.length} results</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="sm" disabled>Previous</Button>
                    <Button variant="outline" size="sm" className="bg-green-600 text-white border-green-600">1</Button>
                    <Button variant="outline" size="sm">Next</Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
