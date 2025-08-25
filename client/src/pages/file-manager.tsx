import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { 
  Upload, 
  Search, 
  Grid3X3, 
  List, 
  Folder, 
  Plus,
  MoreVertical,
  Download,
  Trash2,
  Image,
  FileText,
  File,
  Calendar,
  Filter
} from "lucide-react";

interface FileItem {
  id: string;
  name: string;
  type: "image" | "document" | "other";
  size: string;
  uploadedAt: string;
  thumbnail?: string;
}

const FileCard = ({ file, onSelect, isSelected }: { 
  file: FileItem; 
  onSelect: (id: string) => void;
  isSelected: boolean;
}) => (
  <div className={`bg-white border rounded-lg p-4 cursor-pointer transition-all ${
    isSelected ? 'ring-2 ring-green-500 border-green-500' : 'hover:shadow-md'
  }`}>
    <div className="flex items-center justify-between mb-3">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => onSelect(file.id)}
        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
      />
      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
        <MoreVertical className="h-4 w-4" />
      </Button>
    </div>
    
    <div className="text-center">
      {file.type === "image" && file.thumbnail ? (
        <img 
          src={file.thumbnail} 
          alt={file.name}
          className="w-16 h-16 object-cover rounded mx-auto mb-2"
        />
      ) : (
        <div className="w-16 h-16 bg-gray-100 rounded mx-auto mb-2 flex items-center justify-center">
          {file.type === "image" && <Image className="h-8 w-8 text-gray-400" />}
          {file.type === "document" && <FileText className="h-8 w-8 text-gray-400" />}
          {file.type === "other" && <File className="h-8 w-8 text-gray-400" />}
        </div>
      )}
      
      <div className="text-sm font-medium text-gray-900 truncate" title={file.name}>
        {file.name}
      </div>
      <div className="text-xs text-gray-500">{file.size}</div>
    </div>
  </div>
);

const FolderItem = ({ name, count }: { name: string; count: number }) => (
  <div className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-blue-100 rounded-lg">
        <Folder className="w-5 h-5 text-blue-600" />
      </div>
      <div>
        <h3 className="font-medium text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500">{count} items</p>
      </div>
    </div>
  </div>
);

export default function FileManagerPage() {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const folders = [
    { name: "All", count: 8 },
    { name: "Images", count: 5 },
    { name: "Documents", count: 2 },
    { name: "Templates", count: 1 }
  ];

  const files: FileItem[] = [
    {
      id: "1",
      name: "pexels-jessho-58022.jpg",
      type: "image",
      size: "1.33 MB",
      uploadedAt: "2025-08-23",
      thumbnail: "https://images.unsplash.com/photo-1581091215367-59ab6b3e7c3d?q=80&w=1460&auto=format&fit=crop"
    },
    {
      id: "2",
      name: "Black-and-White-Business-Logo.png",
      type: "image",
      size: "56.52 KB",
      uploadedAt: "2025-08-23",
      thumbnail: "https://images.unsplash.com/photo-1581091215367-59ab6b3e7c3d?q=80&w=1460&auto=format&fit=crop"
    },
    {
      id: "3",
      name: "office-desk-computer-laptop.jpg",
      type: "image",
      size: "2.0 MB",
      uploadedAt: "2025-08-22",
      thumbnail: "https://images.unsplash.com/photo-1581091215367-59ab6b3e7c3d?q=80&w=1460&auto=format&fit=crop"
    },
    {
      id: "4",
      name: "business-plan-template.pdf",
      type: "document",
      size: "1.2 MB",
      uploadedAt: "2025-08-21"
    },
    {
      id: "5",
      name: "email-template-newsletter.html",
      type: "document",
      size: "45.2 KB",
      uploadedAt: "2025-08-20"
    },
    {
      id: "6",
      name: "company-logo-vector.svg",
      type: "other",
      size: "12.8 KB",
      uploadedAt: "2025-08-19"
    }
  ];

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === "all" || file.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const handleFileSelect = (fileId: string) => {
    setSelectedFiles(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId)
        : [...prev, fileId]
    );
  };

  const handleSelectAll = () => {
    if (selectedFiles.length === filteredFiles.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(filteredFiles.map(f => f.id));
    }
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
              File manager
            </div>
            <h1 className="text-3xl font-semibold mb-6">File manager</h1>

            {/* Import Section */}
            <div className="bg-white border rounded-lg p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Import from</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="flex items-center gap-2">
                  <span>URL</span>
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <span>My device</span>
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <span>Google Drive</span>
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <span>Tenor</span>
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <span>Iconfinder</span>
                </Button>
              </div>
            </div>

            {/* Controls */}
            <div className="bg-white border rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedFiles.length === filteredFiles.length && filteredFiles.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-600">Select all</span>
                  </div>
                  
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    Upload
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search files..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-64"
                    />
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    <option value="date">Date uploaded</option>
                    <option value="name">Name</option>
                    <option value="size">Size</option>
                    <option value="type">Type</option>
                  </select>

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

            {/* Folders */}
            <div className="bg-white border rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Folders</h2>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  New folder
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {folders.map((folder, index) => (
                  <FolderItem key={index} name={folder.name} count={folder.count} />
                ))}
              </div>
            </div>

            {/* Files */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Files</h2>
                <div className="flex gap-2">
                  <Button
                    variant={activeFilter === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter("all")}
                  >
                    All
                  </Button>
                  <Button
                    variant={activeFilter === "image" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter("image")}
                  >
                    Images
                  </Button>
                  <Button
                    variant={activeFilter === "document" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter("document")}
                  >
                    Files
                  </Button>
                </div>
              </div>

              {viewMode === "grid" ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {filteredFiles.map((file) => (
                    <FileCard
                      key={file.id}
                      file={file}
                      onSelect={handleFileSelect}
                      isSelected={selectedFiles.includes(file.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredFiles.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedFiles.includes(file.id)}
                          onChange={() => handleFileSelect(file.id)}
                          className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <span className="font-medium">{file.name}</span>
                        <span className="text-sm text-gray-500">({file.size})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">{file.uploadedAt}</span>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Show</span>
                  <select className="border border-gray-300 rounded-md px-2 py-1 text-sm">
                    <option>12</option>
                    <option>24</option>
                    <option>48</option>
                  </select>
                  <span className="text-sm text-gray-600">of {filteredFiles.length} results</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="outline" size="sm" disabled>Previous</Button>
                  <Button variant="outline" size="sm" className="bg-green-600 text-white border-green-600">1</Button>
                  <Button variant="outline" size="sm">Next</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
