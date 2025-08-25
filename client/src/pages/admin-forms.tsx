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
  MousePointer,
  TrendingUp,
  Eye,
  Loader2
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface Form {
  id: string;
  image: string;
  title: string;
  created: string;
  lastRegistration: string;
  subscribers: number;
  popUps: number;
  conversion: number;
  isEditing?: boolean;
}

// API functions
const fetchForms = async (): Promise<Form[]> => {
  const response = await fetch('/api/forms');
  if (!response.ok) {
    throw new Error('Failed to fetch forms');
  }
  const forms = await response.json();
  return forms.map((form: any) => ({
    ...form,
    created: form.created ? new Date(form.created).toISOString().split('T')[0] : '',
    lastRegistration: form.lastRegistration ? new Date(form.lastRegistration).toISOString().split('T')[0] : ''
  }));
};

const createForm = async (formData: Omit<Form, 'id' | 'isEditing'>): Promise<Form> => {
  const response = await fetch('/api/forms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  if (!response.ok) {
    throw new Error('Failed to create form');
  }
  return response.json();
};

const updateForm = async (id: string, formData: Partial<Form>): Promise<Form> => {
  const response = await fetch(`/api/forms/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  if (!response.ok) {
    throw new Error('Failed to update form');
  }
  return response.json();
};

const deleteForm = async (id: string): Promise<void> => {
  const response = await fetch(`/api/forms/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete form');
  }
};

const FormCard = ({ 
  form, 
  onEdit, 
  onSave, 
  onCancel, 
  onImageChange,
  onDelete
}: {
  form: Form;
  onEdit: (id: string) => void;
  onSave: (id: string, updatedForm: Partial<Form>) => void;
  onCancel: (id: string) => void;
  onImageChange: (id: string, imageUrl: string) => void;
  onDelete: (id: string) => void;
}) => {
  const [localForm, setLocalForm] = useState<Form>(form);

  useEffect(() => {
    // Only update localForm if we're not currently editing this form
    if (!form.isEditing) {
      setLocalForm(form);
    }
  }, [form]);

  const handleSave = () => {
    const { isEditing, ...formDataWithoutEditing } = localForm;
    onSave(form.id, formDataWithoutEditing);
  };

  const handleCancel = () => {
    setLocalForm(form);
    onCancel(form.id);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        onImageChange(form.id, imageUrl);
        setLocalForm(prev => ({ ...prev, image: imageUrl }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (form.isEditing) {
    return (
      <div className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="space-y-4">
          {/* Image Upload */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              {localForm.image ? (
                <img 
                  src={localForm.image} 
                  alt={localForm.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-8 h-8 text-gray-400" />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Form Image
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
              value={localForm.title}
              onChange={(e) => setLocalForm(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Form title"
            />
          </div>

          {/* Created Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Created Date
            </label>
            <Input
              type="date"
              value={localForm.created}
              onChange={(e) => setLocalForm(prev => ({ ...prev, created: e.target.value }))}
            />
          </div>

          {/* Last Registration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Registration
            </label>
            <Input
              type="date"
              value={localForm.lastRegistration}
              onChange={(e) => setLocalForm(prev => ({ ...prev, lastRegistration: e.target.value }))}
            />
          </div>

          {/* Subscribers */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subscribers
            </label>
            <Input
              type="number"
              value={localForm.subscribers}
              onChange={(e) => setLocalForm(prev => ({ ...prev, subscribers: parseInt(e.target.value) || 0 }))}
              placeholder="0"
            />
          </div>

          {/* Pop Ups */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pop Ups
            </label>
            <Input
              type="number"
              value={localForm.popUps}
              onChange={(e) => setLocalForm(prev => ({ ...prev, popUps: parseInt(e.target.value) || 0 }))}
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
              value={localForm.conversion}
              onChange={(e) => setLocalForm(prev => ({ ...prev, conversion: parseFloat(e.target.value) || 0 }))}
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
            {form.image ? (
              <img 
                src={form.image} 
                alt={form.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <ImageIcon className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">{form.title}</h3>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {form.created}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {form.subscribers}
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => onEdit(form.id)}>
            <Edit className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(form.id)} className="text-red-600 hover:text-red-700">
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{form.subscribers}</div>
          <div className="text-gray-500">Subscribers</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{form.popUps}</div>
          <div className="text-gray-500">Pop Ups</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-semibold text-gray-900">{form.conversion}%</div>
          <div className="text-gray-500">Conversion</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t text-sm text-gray-500">
        Last registration: {form.lastRegistration}
      </div>
    </div>
  );
};

export default function AdminFormsPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch forms from backend
  const { data: forms = [], isLoading, error } = useQuery({
    queryKey: ['forms'],
    queryFn: fetchForms,
  });

  // Mutations
  const createFormMutation = useMutation({
    mutationFn: createForm,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
      setEditingId(null);
    },
  });

  const updateFormMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Form> }) => updateForm(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
      setEditingId(null);
    },
  });

  const deleteFormMutation = useMutation({
    mutationFn: deleteForm,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
    },
  });

  const filteredForms = forms.filter(form => 
    form.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (id: string) => {
    setEditingId(id);
  };

  const handleSave = (id: string, updatedForm: Partial<Form>) => {
    if (id === 'new') {
      // Create new form
      const { isEditing, ...formData } = updatedForm;
      createFormMutation.mutate(formData as Omit<Form, 'id' | 'isEditing'>);
    } else {
      // Update existing form
      const { isEditing, ...formData } = updatedForm;
      updateFormMutation.mutate({ id, data: formData });
    }
  };

  const handleCancel = (id: string) => {
    setEditingId(null);
  };

  const handleImageChange = (id: string, imageUrl: string) => {
    // Update the form in the forms array with the new image
    const updatedForms = forms.map(form => 
      form.id === id ? { ...form, image: imageUrl } : form
    );
    // Update the query cache directly
    queryClient.setQueryData(['forms'], updatedForms);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this form?')) {
      deleteFormMutation.mutate(id);
    }
  };

  const handleAddForm = () => {
    setEditingId('new');
  };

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
              Admin / Forms
            </div>
            <h1 className="text-3xl font-semibold mb-6">Admin Forms Management</h1>

            {/* Controls */}
            <div className="bg-white border rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button onClick={handleAddForm} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    Add New Form
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search forms..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-64"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Forms Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredForms.map((form) => (
                <FormCard
                  key={form.id}
                  form={{
                    ...form,
                    isEditing: editingId === form.id
                  }}
                  onEdit={handleEdit}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  onImageChange={handleImageChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {filteredForms.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Eye className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No forms found</h3>
                <p className="text-gray-500 mb-4">
                  {search ? "Try adjusting your search terms" : "Get started by adding your first form"}
                </p>
                {!search && (
                  <Button onClick={handleAddForm}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Form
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
