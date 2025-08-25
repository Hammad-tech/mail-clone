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
  Mail,
  Eye,
  MousePointer,
  Zap,
  Loader2
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface Automation {
  id: string;
  image: string;
  title: string;
  created: string;
  sent: number;
  opened: number;
  clicked: number;
  isEditing?: boolean;
}

// API functions
const fetchAutomations = async (): Promise<Automation[]> => {
  const response = await fetch('/api/automations');
  if (!response.ok) {
    throw new Error('Failed to fetch automations');
  }
  const automations = await response.json();
  return automations.map((automation: any) => ({
    ...automation,
    created: automation.created ? new Date(automation.created).toISOString().split('T')[0] : ''
  }));
};

const createAutomation = async (automationData: Omit<Automation, 'id' | 'isEditing'>): Promise<Automation> => {
  const response = await fetch('/api/automations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(automationData),
  });
  if (!response.ok) {
    throw new Error('Failed to create automation');
  }
  return response.json();
};

const updateAutomation = async (id: string, automationData: Partial<Automation>): Promise<Automation> => {
  const response = await fetch(`/api/automations/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(automationData),
  });
  if (!response.ok) {
    throw new Error('Failed to update automation');
  }
  return response.json();
};

const deleteAutomation = async (id: string): Promise<void> => {
  const response = await fetch(`/api/automations/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete automation');
  }
};

const AutomationCard = ({ 
  automation, 
  onEdit, 
  onSave, 
  onCancel, 
  onImageChange,
  onDelete
}: {
  automation: Automation;
  onEdit: (id: string) => void;
  onSave: (id: string, updatedAutomation: Partial<Automation>) => void;
  onCancel: (id: string) => void;
  onImageChange: (id: string, imageUrl: string) => void;
  onDelete: (id: string) => void;
}) => {
  const [localAutomation, setLocalAutomation] = useState<Automation>(automation);

  useEffect(() => {
    setLocalAutomation(automation);
  }, [automation]);

  const handleSave = () => {
    onSave(automation.id, localAutomation);
  };

  const handleCancel = () => {
    setLocalAutomation(automation);
    onCancel(automation.id);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        onImageChange(automation.id, imageUrl);
        setLocalAutomation(prev => ({ ...prev, image: imageUrl }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (automation.isEditing) {
    return (
      <div className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Image Upload */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              {localAutomation.image ? (
                <img 
                  src={localAutomation.image} 
                  alt={localAutomation.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-8 h-8 text-gray-400" />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Automation Image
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
              value={localAutomation.title}
              onChange={(e) => setLocalAutomation(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Automation title"
            />
          </div>

          {/* Created Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Created Date
            </label>
            <Input
              type="date"
              value={localAutomation.created}
              onChange={(e) => setLocalAutomation(prev => ({ ...prev, created: e.target.value }))}
            />
          </div>

          {/* Sent */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sent
            </label>
            <Input
              type="number"
              value={localAutomation.sent}
              onChange={(e) => setLocalAutomation(prev => ({ ...prev, sent: parseInt(e.target.value) || 0 }))}
              placeholder="0"
            />
          </div>

          {/* Opened */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Opened
            </label>
            <Input
              type="number"
              value={localAutomation.opened}
              onChange={(e) => setLocalAutomation(prev => ({ ...prev, opened: parseInt(e.target.value) || 0 }))}
              placeholder="0"
            />
          </div>

          {/* Clicked */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Clicked
            </label>
            <Input
              type="number"
              value={localAutomation.clicked}
              onChange={(e) => setLocalAutomation(prev => ({ ...prev, clicked: parseInt(e.target.value) || 0 }))}
              placeholder="0"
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
            {automation.image ? (
              <img 
                src={automation.image} 
                alt={automation.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <ImageIcon className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">{automation.title}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {automation.created}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                {automation.sent}
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => onEdit(automation.id)}>
            <Edit className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(automation.id)} className="text-red-600 hover:text-red-700">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{automation.sent}</div>
          <div className="text-gray-500">Sent</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{automation.opened}</div>
          <div className="text-gray-500">Opened</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{automation.clicked}</div>
          <div className="text-gray-500">Clicked</div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="mt-4 pt-4 border-t">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="text-center p-2 bg-blue-50 rounded">
            <div className="text-lg font-semibold text-blue-900">
              {automation.sent > 0 ? ((automation.opened / automation.sent) * 100).toFixed(1) : 0}%
            </div>
            <div className="text-blue-600">Open Rate</div>
          </div>
          <div className="text-center p-2 bg-green-50 rounded">
            <div className="text-lg font-semibold text-green-900">
              {automation.opened > 0 ? ((automation.clicked / automation.opened) * 100).toFixed(1) : 0}%
            </div>
            <div className="text-green-600">Click Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AdminAutomationPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch automations from backend
  const { data: automations = [], isLoading, error } = useQuery({
    queryKey: ['automations'],
    queryFn: fetchAutomations,
  });

  // Mutations
  const createAutomationMutation = useMutation({
    mutationFn: createAutomation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['automations'] });
      setEditingId(null);
    },
  });

  const updateAutomationMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Automation> }) => updateAutomation(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['automations'] });
      setEditingId(null);
    },
  });

  const deleteAutomationMutation = useMutation({
    mutationFn: deleteAutomation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['automations'] });
    },
  });

  const filteredAutomations = automations.filter(automation => 
    automation.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (id: string) => {
    setEditingId(id);
  };

  const handleSave = (id: string, updatedAutomation: Partial<Automation>) => {
    if (id === 'new') {
      // Create new automation
      const { isEditing, ...automationData } = updatedAutomation;
      createAutomationMutation.mutate(automationData as Omit<Automation, 'id' | 'isEditing'>);
    } else {
      // Update existing automation
      const { isEditing, ...automationData } = updatedAutomation;
      updateAutomationMutation.mutate({ id, data: automationData });
    }
  };

  const handleCancel = (id: string) => {
    setEditingId(null);
  };

  const handleImageChange = (id: string, imageUrl: string) => {
    // This will be handled when saving
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this automation?')) {
      deleteAutomationMutation.mutate(id);
    }
  };

  const handleAddAutomation = () => {
    setEditingId('new');
  };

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
        <div className="text-center">
          <div className="text-red-600 mb-2">Error loading automations</div>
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
              Admin / Automation
            </div>
            <h1 className="text-3xl font-semibold mb-6">Admin Automation Management</h1>

            {/* Controls */}
            <div className="bg-white border rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button onClick={handleAddAutomation} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add New Automation
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search automations..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-64"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Automations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAutomations.map((automation) => (
                <AutomationCard
                  key={automation.id}
                  automation={{
                    ...automation,
                    isEditing: editingId === automation.id
                  }}
                  onEdit={handleEdit}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  onImageChange={handleImageChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {filteredAutomations.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No automations found</h3>
                <p className="text-gray-500 mb-4">
                  {search ? "Try adjusting your search terms" : "Get started by adding your first automation"}
                </p>
                {!search && (
                  <Button onClick={handleAddAutomation}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Automation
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
