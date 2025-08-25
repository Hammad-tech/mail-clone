import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { 
  Plus, 
  Search, 
  Edit, 
  Save, 
  X,
  Image as ImageIcon,
  Calendar,
  Users,
  Eye,
  TrendingUp,
  Globe,
  Loader2
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface Site {
  id: string;
  image: string;
  title: string;
  created: string;
  lastRegistration: string;
  subscribed: number;
  views: number;
  conversion: number;
  isEditing?: boolean;
}

// API functions
const fetchSites = async (): Promise<Site[]> => {
  const response = await fetch('/api/sites');
  if (!response.ok) {
    throw new Error('Failed to fetch sites');
  }
  const sites = await response.json();
  return sites.map((site: any) => ({
    ...site,
    created: site.created ? new Date(site.created).toISOString().split('T')[0] : '',
    lastRegistration: site.lastRegistration ? new Date(site.lastRegistration).toISOString().split('T')[0] : ''
  }));
};

const createSite = async (siteData: Omit<Site, 'id' | 'isEditing'>): Promise<Site> => {
  const response = await fetch('/api/sites', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(siteData),
  });
  if (!response.ok) {
    throw new Error('Failed to create site');
  }
  return response.json();
};

const updateSite = async (id: string, siteData: Partial<Site>): Promise<Site> => {
  const response = await fetch(`/api/sites/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(siteData),
  });
  if (!response.ok) {
    throw new Error('Failed to update site');
  }
  return response.json();
};

const deleteSite = async (id: string): Promise<void> => {
  const response = await fetch(`/api/sites/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete site');
  }
};

const SiteCard = ({ 
  site, 
  onEdit, 
  onSave, 
  onCancel, 
  onImageChange,
  onDelete
}: {
  site: Site;
  onEdit: (id: string) => void;
  onSave: (id: string, updatedSite: Partial<Site>) => void;
  onCancel: (id: string) => void;
  onImageChange: (id: string, imageUrl: string) => void;
  onDelete: (id: string) => void;
}) => {
  const [localSite, setLocalSite] = useState<Site>(site);

  useEffect(() => {
    setLocalSite(site);
  }, [site]);

  const handleSave = () => {
    onSave(site.id, localSite);
  };

  const handleCancel = () => {
    setLocalSite(site);
    onCancel(site.id);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        onImageChange(site.id, imageUrl);
        setLocalSite(prev => ({ ...prev, image: imageUrl }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (site.isEditing) {
    return (
      <div className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Image Upload */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              {localSite.image ? (
                <img 
                  src={localSite.image} 
                  alt={localSite.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-8 h-8 text-gray-400" />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <Input
              value={localSite.title}
              onChange={(e) => setLocalSite(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Site title"
            />
          </div>

          {/* Created Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Created Date
            </label>
            <Input
              type="date"
              value={localSite.created}
              onChange={(e) => setLocalSite(prev => ({ ...prev, created: e.target.value }))}
            />
          </div>

          {/* Last Registration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Registration
            </label>
            <Input
              type="date"
              value={localSite.lastRegistration}
              onChange={(e) => setLocalSite(prev => ({ ...prev, lastRegistration: e.target.value }))}
            />
          </div>

          {/* Subscribed */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subscribed
            </label>
            <Input
              type="number"
              value={localSite.subscribed}
              onChange={(e) => setLocalSite(prev => ({ ...prev, subscribed: parseInt(e.target.value) || 0 }))}
              placeholder="0"
            />
          </div>

          {/* Views */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Views
            </label>
            <Input
              type="number"
              value={localSite.views}
              onChange={(e) => setLocalSite(prev => ({ ...prev, views: parseInt(e.target.value) || 0 }))}
              placeholder="0"
            />
          </div>

          {/* Conversion */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Conversion (%)
            </label>
            <Input
              type="number"
              value={localSite.conversion}
              onChange={(e) => setLocalSite(prev => ({ ...prev, conversion: parseFloat(e.target.value) || 0 }))}
              placeholder="0.00"
              step="0.01"
              min="0"
              max="100"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button onClick={handleSave} size="sm" className="flex-1">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button onClick={handleCancel} variant="outline" size="sm" className="flex-1">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
            {site.image ? (
              <img 
                src={site.image} 
                alt={site.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <ImageIcon className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">{site.title}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {site.created}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {site.subscribed}
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => onEdit(site.id)}>
            <Edit className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(site.id)} className="text-red-600 hover:text-red-700">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{site.subscribed}</div>
          <div className="text-gray-500">Subscribed</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{site.views}</div>
          <div className="text-gray-500">Views</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{site.conversion}%</div>
          <div className="text-gray-500">Conversion</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t text-sm text-gray-500">
        Last registration: {site.lastRegistration}
      </div>
    </div>
  );
};

export default function AdminSitesPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch sites from backend
  const { data: sites = [], isLoading, error } = useQuery({
    queryKey: ['sites'],
    queryFn: fetchSites,
  });

  // Mutations
  const createSiteMutation = useMutation({
    mutationFn: createSite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
      setEditingId(null);
    },
  });

  const updateSiteMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Site> }) => updateSite(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
      setEditingId(null);
    },
  });

  const deleteSiteMutation = useMutation({
    mutationFn: deleteSite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sites'] });
    },
  });

  const filteredSites = sites.filter(site => 
    site.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (id: string) => {
    setEditingId(id);
  };

  const handleSave = (id: string, updatedSite: Partial<Site>) => {
    if (id === 'new') {
      // Create new site
      const { isEditing, ...siteData } = updatedSite;
      createSiteMutation.mutate(siteData as Omit<Site, 'id' | 'isEditing'>);
    } else {
      // Update existing site
      const { isEditing, ...siteData } = updatedSite;
      updateSiteMutation.mutate({ id, data: siteData });
    }
  };

  const handleCancel = (id: string) => {
    setEditingId(null);
  };

  const handleImageChange = (id: string, imageUrl: string) => {
    // This will be handled when saving
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this site?')) {
      deleteSiteMutation.mutate(id);
    }
  };

  const handleAddSite = () => {
    setEditingId('new');
  };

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
              Admin / Sites
            </div>
            <h1 className="text-3xl font-semibold mb-6">Admin Sites Management</h1>

            {/* Controls */}
            <div className="bg-white border rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button onClick={handleAddSite} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add New Site
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search sites..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-64"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sites Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredSites.map((site) => (
                <SiteCard
                  key={site.id}
                  site={{
                    ...site,
                    isEditing: editingId === site.id
                  }}
                  onEdit={handleEdit}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  onImageChange={handleImageChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {filteredSites.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Globe className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No sites found</h3>
                <p className="text-gray-500 mb-4">
                  {search ? "Try adjusting your search terms" : "Get started by adding your first site"}
                </p>
                {!search && (
                  <Button onClick={handleAddSite}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Site
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
