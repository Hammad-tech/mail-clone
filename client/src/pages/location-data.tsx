import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Globe } from "lucide-react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

export default function LocationDataPage() {
  const { campaignId } = useParams();

  // Mock location data
  const locationData = [
    { country: "United States", recipients: 10518 },
    { country: "Canada", recipients: 2629 },
    { country: "United Kingdom", recipients: 1753 },
    { country: "Australia", recipients: 1402 },
    { country: "Germany", recipients: 1227 },
    { country: "France", recipients: 892 },
    { country: "Netherlands", recipients: 654 },
    { country: "Sweden", recipients: 432 },
    { country: "Norway", recipients: 298 },
    { country: "Denmark", recipients: 195 }
  ];

  const totalRecipients = locationData.reduce((sum, country) => sum + country.recipients, 0);

  const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

  return (
    <div className="min-h-screen max-h-screen flex bg-gray-100">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>
      
      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        <Header />
        
        <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              className="mb-4 text-gray-600 hover:text-gray-900"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Campaign Report
            </Button>
            <h1 className="text-2xl font-medium text-gray-900 mb-2">Location Data</h1>
            <p className="text-gray-600">Geographic distribution of campaign recipients</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* World Map */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Locations</h3>
              <div className="bg-gray-50 rounded-lg p-4 h-80 flex items-center justify-center relative">
                <ComposableMap
                  projection="geoEqualEarth"
                  projectionConfig={{
                    scale: 120,
                  }}
                  width={500}
                  height={300}
                >
                  <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                      geographies.map((geo) => {
                        const countryName = geo.properties.NAME;
                        const countryData = locationData.find(d => d.country === countryName);
                        
                        let fillColor = "#f3f4f6"; // Default light gray
                        if (countryData) {
                          if (countryData.recipients > 5000) {
                            fillColor = "#059669"; // Dark green for high
                          } else if (countryData.recipients > 1000) {
                            fillColor = "#10b981"; // Medium green
                          } else {
                            fillColor = "#6ee7b7"; // Light green for low
                          }
                        }

                        return (
                          <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            fill={fillColor}
                            stroke="#ffffff"
                            strokeWidth={0.5}
                            style={{
                              default: { outline: "none" },
                              hover: { outline: "none", fill: "#047857" },
                              pressed: { outline: "none" }
                            }}
                          />
                        );
                      })
                    }
                  </Geographies>
                </ComposableMap>
                
                {/* Map Legend */}
                <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg">
                  <h4 className="text-sm font-semibold mb-2">Recipients</h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-green-700 rounded"></div>
                      <span className="text-xs">1000+</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-green-500 rounded"></div>
                      <span className="text-xs">3+</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-green-300 rounded"></div>
                      <span className="text-xs">2+</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Countries List */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Countries</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {locationData.map((country, index) => {
                  const percentage = ((country.recipients / totalRecipients) * 100).toFixed(1);
                  return (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="font-medium text-gray-900">{country.country}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{country.recipients.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{percentage}%</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-semibold">{locationData.length}</div>
                  <div className="text-sm text-gray-600">Countries</div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 font-semibold text-lg">US</span>
                </div>
                <div>
                  <div className="text-2xl font-semibold">10,518</div>
                  <div className="text-sm text-gray-600">Top Country</div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600 font-semibold">%</span>
                </div>
                <div>
                  <div className="text-2xl font-semibold">55.3%</div>
                  <div className="text-sm text-gray-600">US Share</div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <span className="text-orange-600 font-semibold">#</span>
                </div>
                <div>
                  <div className="text-2xl font-semibold">{totalRecipients.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Total Recipients</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}