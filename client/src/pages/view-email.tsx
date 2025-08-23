import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Copy, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ViewEmailPage() {
  const { campaignId } = useParams();
  const [clickMapEnabled, setClickMapEnabled] = useState(true);
  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const { toast } = useToast();

  const { data: campaign } = useQuery({
    queryKey: ["/api/campaigns", campaignId],
  });

  const handleCopyUrl = () => {
    const url = `https://preview.mailerlite.io/preview/139677/emails/150687983234865532`;
    navigator.clipboard.writeText(url);
    toast({ title: "URL copied to clipboard" });
  };

  const handleTemplateUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setTemplateFile(file);
      toast({ title: `Template "${file.name}" uploaded successfully` });
    }
  };

  const handleViewInBrowser = () => {
    window.open(`https://preview.mailerlite.io/preview/139677/emails/150687983234865532`, '_blank');
  };

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        <Header />
        
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-medium text-gray-900 mb-2">View Email</h1>
            <p className="text-gray-600">Campaign email preview and details</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Email Details */}
            <div className="lg:col-span-1">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm text-gray-600">Subject</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-orange-500">🏠</span>
                      <span className="font-medium">Planning a Home Renovation? Don't Start Without This!</span>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600">Sender</Label>
                    <div className="mt-1 font-medium">
                      Great Daily Blog (newsletter@greatdailyblog.com)
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm text-gray-600">Language</Label>
                    <div className="mt-1 font-medium">English</div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-600">Preview URL</span>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={handleCopyUrl}>
                        <Copy className="w-4 h-4" />
                      </Button>
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-gray-600">Click map</span>
                        <Switch 
                          checked={clickMapEnabled} 
                          onCheckedChange={setClickMapEnabled}
                          className="data-[state=checked]:bg-green-600"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 bg-white p-2 rounded border break-all">
                    https://preview.mailerlite.io/preview/139677/emails/150687983234865532
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleViewInBrowser}
                    className="w-full mt-3 flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View in browser
                  </Button>
                </div>

                {/* Template Upload */}
                <div className="mt-6">
                  <Label className="text-sm text-gray-600 mb-2 block">Upload Template</Label>
                  <Input
                    type="file"
                    accept=".html,.htm"
                    onChange={handleTemplateUpload}
                    className="mb-2"
                  />
                  {templateFile && (
                    <p className="text-sm text-green-600">
                      Template uploaded: {templateFile.name}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Upload HTML template from your device (not as link)
                  </p>
                </div>
              </Card>
            </div>

            {/* Email Preview */}
            <div className="lg:col-span-2">
              <Card className="p-0 overflow-hidden h-[800px]">
                <div className="bg-black text-white p-4 text-center">
                  <h2 className="text-xl font-bold text-orange-500">Great Daily Blog</h2>
                  <p className="text-sm text-gray-300">HOME RENOVATION</p>
                </div>
                
                <div className="p-6 bg-black min-h-[600px] flex flex-col items-center justify-center">
                  <div className="bg-gray-700 rounded-lg p-8 text-center max-w-md">
                    <div className="w-16 h-16 bg-orange-500 rounded mx-auto mb-4 flex items-center justify-center">
                      <span className="text-2xl">🔨</span>
                    </div>
                    <h3 className="text-white text-lg font-semibold mb-2">Construction Tools</h3>
                    <p className="text-gray-300 text-sm mb-4">
                      Essential tools and tips for your home renovation project
                    </p>
                    <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                      Learn More
                    </Button>
                  </div>
                  
                  <div className="mt-8 text-center">
                    <h4 className="text-white text-xl font-bold mb-2">
                      Renovating? Avoid costly mistakes with these
                    </h4>
                    <p className="text-gray-300 text-sm">
                      Professional tips to save time and money
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}