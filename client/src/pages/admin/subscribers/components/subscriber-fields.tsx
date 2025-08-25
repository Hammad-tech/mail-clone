import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { List, Edit, Trash2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FieldData {
  id: string;
  name: string;
  type: string;
  tag: string;
  required: boolean;
  createdAt: string;
}

interface SubscriberFieldsProps {
  showAddForm?: boolean;
  onShowAddForm?: (show: boolean) => void;
}

export function SubscriberFields({ showAddForm, onShowAddForm }: SubscriberFieldsProps) {
  const [newField, setNewField] = useState({ name: '', type: 'text', description: '' });
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<FieldData>>({});
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Fetch fields from API
  const { data: fields = [], isLoading } = useQuery({
    queryKey: ['subscriber-fields'],
    queryFn: async (): Promise<FieldData[]> => {
      try {
        const response = await fetch('/api/subscriber-fields');
        if (!response.ok) {
          // Return default fields if API fails
          return [
            {
              id: '1',
              name: 'Company Name',
              type: 'text',
              tag: '{{company_name}}',
              required: false,
              createdAt: new Date().toISOString()
            },
            {
              id: '2',
              name: 'Phone Number',
              type: 'text',
              tag: '{{phone}}',
              required: false,
              createdAt: new Date().toISOString()
            },
            {
              id: '3',
              name: 'Birthday',
              type: 'date',
              tag: '{{birthday}}',
              required: false,
              createdAt: new Date().toISOString()
            }
          ];
        }
        return await response.json();
      } catch (error) {
        console.error('Failed to fetch fields:', error);
        return [];
      }
    }
  });

  // Create field mutation
  const createFieldMutation = useMutation({
    mutationFn: async (fieldData: { name: string; type: string; description: string }) => {
      const response = await fetch('/api/subscriber-fields', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fieldData,
          tag: `{{${fieldData.name.toLowerCase().replace(/\s+/g, '_')}}}`
        })
      });
      if (!response.ok) throw new Error('Failed to create field');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriber-fields'] });
      setNewField({ name: '', type: 'text', description: '' });
      onShowAddForm?.(false);
      toast({ title: 'Success', description: 'Field created successfully' });
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to create field', variant: 'destructive' });
    }
  });

  // Update field mutation
  const updateFieldMutation = useMutation({
    mutationFn: async ({ id, ...data }: Partial<FieldData> & { id: string }) => {
      const response = await fetch(`/api/subscriber-fields/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to update field');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriber-fields'] });
      setEditingField(null);
      setEditData({});
      toast({ title: 'Success', description: 'Field updated successfully' });
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to update field', variant: 'destructive' });
    }
  });

  // Delete field mutation
  const deleteFieldMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/subscriber-fields/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete field');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriber-fields'] });
      toast({ title: 'Success', description: 'Field deleted successfully' });
    },
    onError: () => {
      toast({ title: 'Error', description: 'Failed to delete field', variant: 'destructive' });
    }
  });

  const handleCreateField = () => {
    if (newField.name.trim()) {
      createFieldMutation.mutate(newField);
    }
  };

  const handleEditField = (field: FieldData) => {
    setEditingField(field.id);
    setEditData(field);
  };

  const handleUpdateField = () => {
    if (editingField && editData.name?.trim()) {
      updateFieldMutation.mutate({ id: editingField, ...editData });
    }
  };

  const handleDeleteField = (id: string) => {
    if (confirm('Are you sure you want to delete this field?')) {
      deleteFieldMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-muted/20 rounded-md animate-pulse" />
        ))}
      </div>
    );
  }

  if (fields.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <List className="h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-1">No custom fields found</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Create custom fields to collect additional subscriber information.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Add Field Form */}
      {showAddForm && (
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Add Custom Field</h3>
            <Button variant="ghost" size="sm" onClick={() => onShowAddForm?.(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Field Name</label>
              <Input 
                placeholder="Enter field name" 
                value={newField.name}
                onChange={(e) => setNewField(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Field Type</label>
              <select 
                className="w-full p-2 border rounded"
                value={newField.type}
                onChange={(e) => setNewField(prev => ({ ...prev, type: e.target.value }))}
              >
                <option value="text">Text</option>
                <option value="number">Number</option>
                <option value="date">Date</option>
                <option value="select">Dropdown</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <Input 
                placeholder="Enter field description" 
                value={newField.description}
                onChange={(e) => setNewField(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={handleCreateField}
                disabled={createFieldMutation.isPending || !newField.name.trim()}
              >
                {createFieldMutation.isPending ? 'Adding...' : 'Add Field'}
              </Button>
              <Button variant="outline" onClick={() => onShowAddForm?.(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
      
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Tag</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {fields.map((field) => (
              <TableRow key={field.id}>
                <TableCell className="font-medium">
                  {editingField === field.id ? (
                    <Input
                      value={editData.name || ''}
                      onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                      className="font-medium"
                    />
                  ) : (
                    field.name
                  )}
                </TableCell>
                <TableCell>
                  {editingField === field.id ? (
                    <select 
                      className="w-full p-1 border rounded text-xs"
                      value={editData.type || field.type}
                      onChange={(e) => setEditData(prev => ({ ...prev, type: e.target.value }))}
                    >
                      <option value="text">Text</option>
                      <option value="number">Number</option>
                      <option value="date">Date</option>
                      <option value="select">Dropdown</option>
                    </select>
                  ) : (
                    <Badge variant="outline">{field.type}</Badge>
                  )}
                </TableCell>
                <TableCell>
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {field.tag}
                  </code>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    {editingField === field.id ? (
                      <>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={handleUpdateField}
                          disabled={updateFieldMutation.isPending}
                        >
                          {updateFieldMutation.isPending ? 'Saving...' : 'Save'}
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            setEditingField(null);
                            setEditData({});
                          }}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleEditField(field)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteField(field.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
