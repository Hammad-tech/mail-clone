import { useState } from "react";
import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { CampaignReport } from "@shared/campaign-report-types";
import { StatKPI, Bar } from "@/components/report/stat-kpi";
import OpensClicksChart from "@/components/report/opens-clicks-chart";
import ReadingEnvironment from "@/components/report/reading-environment";
import TopEmailClientsTable from "@/components/report/top-email-clients-table";
import LinkActivityTable from "@/components/report/link-activity-table";
import SubscriberTable from "@/components/report/subscriber-table";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { scaleThreshold } from "d3-scale";
import { geoEqualEarth } from "d3-geo";

const Tab = ({ label, active = false, onClick }: { label: string; active?: boolean; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`px-3 py-3 -mb-px border-b-2 ${active ? "border-emerald-600 text-emerald-700 font-medium" : "border-transparent text-slate-600 hover:text-slate-800"}`}
  >
    {label}
  </button>
);

export default function CampaignReportPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");
  
  const { data: report, isLoading } = useQuery<CampaignReport>({
    queryKey: ["/api/campaigns", id, "report"],
  });

  // Fetch campaign-specific reports data for pie chart
  const { data: campaignReportData } = useQuery<{
    desktopPercentage: number;
    mobilePercentage: number;
    webmailPercentage: number;
  }>({
    queryKey: [`/api/campaigns/${id}/reports`],
  });

  // Fetch subscriber activity data for this campaign
  const { data: subscriberActivityData = [] } = useQuery<Array<{
    email: string;
    opens: number;
    clicks: number;
  }>>({
    queryKey: ["/api/campaigns", id, "subscriber-activity"],
    enabled: !!id,
  });

  // Fetch link activity data for this campaign
  const { data: linkActivityData = [] } = useQuery<Array<{
    label: string;
    url: string;
    uniqueClicks: number;
    totalClicks: number;
  }>>({
    queryKey: ["/api/campaigns", id, "link-activity"],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Loading campaign report...</div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Campaign report not found</div>
      </div>
    );
  }

  const sent = new Date(report.sentAtISO);
  const t = report.totals;

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <>
            {/* KPIs - Exact MailerLite layout */}
            <div className="bg-white border rounded-lg p-6">
              {/* Total emails sent - full width */}
              <div className="mb-6">
                <div className="text-slate-500 text-sm">Total emails sent</div>
                <div className="text-4xl font-semibold tracking-tight">{t.sent.toLocaleString()}</div>
              </div>
              
              {/* Three metrics in horizontal row */}
              <div className="grid grid-cols-3 gap-8 mb-6">
                <div className="border-r border-gray-200 pr-8">
                  <div className="text-slate-500 text-sm mb-1 flex items-center gap-1">
                    <span>Opened</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.opened.toLocaleString()}</span>
                  </div>
                  <div className="text-2xl font-semibold mb-2">{t.openedPct}%</div>
                  <Bar pct={t.openedPct} colorClass="bg-emerald-500" />
                </div>
                <div className="border-r border-gray-200 pr-8">
                  <div className="text-slate-500 text-sm mb-1 flex items-center gap-1">
                    <span>Clicked</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.clicked}</span>
                  </div>
                  <div className="text-2xl font-semibold mb-2">{t.clickedPct}%</div>
                  <Bar pct={t.clickedPct} colorClass="bg-blue-500" />
                </div>
                <div>
                  <div className="text-slate-500 text-sm mb-1">Click to open rate</div>
                  <div className="text-2xl font-semibold mb-2">{t.ctorPct}%</div>
                  <Bar pct={t.ctorPct} colorClass="bg-violet-500" />
                </div>
              </div>
              
              {/* Divider */}
              <div className="border-t border-gray-200 my-6"></div>
              
              {/* Two columns, three rows for additional metrics */}
              <div className="grid grid-cols-2 gap-x-12 gap-y-4 text-sm">
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <div className="text-slate-500 flex items-center gap-1">
                    <span>Unsubscribed</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.unsub}</span>
                  </div>
                  <span className="font-medium">{t.unsubPct}%</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <div className="text-slate-500 flex items-center gap-1">
                    <span>Hard bounce</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.hardBounce.toLocaleString()}</span>
                  </div>
                  <span className="font-medium">{t.hardBouncePct}%</span>
                </div>
                
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <div className="text-slate-500 flex items-center gap-1">
                    <span>Spam complaints</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.spamComplaints || 0}</span>
                  </div>
                  <span className="font-medium">{t.spamComplaintsPct || 0}%</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <div className="text-slate-500 flex items-center gap-1">
                    <span>Soft bounce</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.softBounce.toLocaleString()}</span>
                  </div>
                  <span className="font-medium">{t.softBouncePct}%</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-slate-500 flex items-center gap-1">
                    <span>Forwarded</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.forwarded || 0}</span>
                  </div>
                  <span className="font-medium">{t.forwardedPct || 0}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-slate-500 flex items-center gap-1">
                    <span>Social interactions</span>
                    <span className="text-[10px]">👤</span>
                    <span>{t.socialInteractions || 0}</span>
                  </div>
                  <span className="font-medium">{t.socialPct || 0}%</span>
                </div>
              </div>
            </div>



            {/* Opens vs clicks chart */}
            <div className="mt-6 bg-white border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Opens and clicks for the first 24 hours</h3>
                <Button variant="outline" size="sm" className="flex items-center space-x-1">
                  <span>Export</span>
                  <ChevronDown className="w-3 h-3" />
                </Button>
              </div>
              <OpensClicksChart data={report.series24h} />
            </div>

            {/* Environment + top clients */}
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div className="bg-white border rounded-lg p-4">
                <h3 className="font-medium mb-4">Reading environment</h3>
                <ReadingEnvironment 
                  desktopPercentage={campaignReportData?.desktopPercentage || 33}
                  mobilePercentage={campaignReportData?.mobilePercentage || 34}
                  webmailPercentage={campaignReportData?.webmailPercentage || 33}
                />
              </div>
              <div className="bg-white border rounded-lg p-4">
                <h3 className="font-medium mb-4">Top email clients</h3>
                <TopEmailClientsTable rows={report.clients} />
              </div>
            </div>

            {/* Links */}
            <div className="mt-6 bg-white border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Link activity</h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setActiveTab("link-activity")}
                >
                  All activity
                </Button>
              </div>
              <div className="mt-3">
                <LinkActivityTable rows={linkActivityData.length > 0 ? linkActivityData.map(item => ({
                  label: item.label,
                  url: item.url,
                  uniqueClicks: item.uniqueClicks,
                  totalClicks: item.totalClicks
                })) : report.links} />
              </div>
            </div>

            {/* Recipients */}
            <div className="mt-6 bg-white border rounded-lg p-4">
              <h3 className="font-medium mb-4">Recipients</h3>
              <div className="text-sm text-slate-600">
                <div className="cursor-pointer hover:text-blue-600">All subscribers</div>
              </div>
            </div>
          </>
        );

      case "view-email":
        return (
          <div className="space-y-6">
            {/* Details Table */}
            <div className="bg-white border rounded-lg overflow-hidden">
              <div className="border-b px-4 py-3 text-sm font-semibold">Details</div>
              <div className="divide-y text-sm">
                <div className="grid grid-cols-12 px-4 py-3">
                  <div className="col-span-12 md:col-span-3 text-gray-500">Subject</div>
                  <div className="col-span-12 md:col-span-9 text-gray-900">{report.emailDetails?.subject || "🏠 Planning a Home Renovation? Don't Start Without This!"}</div>
                </div>
                <div className="grid grid-cols-12 px-4 py-3">
                  <div className="col-span-12 md:col-span-3 text-gray-500">Sender</div>
                  <div className="col-span-12 md:col-span-9 text-gray-900">{report.emailDetails?.sender || "Great daily Blog (newsletter@greatdailyblog.com)"}</div>
                </div>
                <div className="grid grid-cols-12 px-4 py-3">
                  <div className="col-span-12 md:col-span-3 text-gray-500">Language</div>
                  <div className="col-span-12 md:col-span-9 text-gray-900">{report.emailDetails?.language || "English"}</div>
                </div>
              </div>
            </div>

            {/* URL and Controls Row */}
            <div className="flex items-center gap-3 bg-gray-50 p-3 rounded border">
              <input
                readOnly
                className="flex-1 px-3 py-2 text-sm border rounded bg-white"
                value="https://preview.mailerlite.io/preview/1396772/emails/150687983239486532"
              />
              <Button variant="outline" size="sm">
                Copy URL
              </Button>
              <span className="text-sm text-gray-600">Click map</span>
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  defaultChecked={true}
                />
                <div className="h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-green-500 transition-colors"></div>
                <div className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform peer-checked:translate-x-5" />
              </label>
              <Button variant="outline" size="sm">
                More
                <ChevronDown className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* View in browser link */}
            <div className="text-right">
              <a
                href="https://preview.mailerlite.io/preview/1396772/emails/150687983239486532"
                className="text-sm text-gray-600 hover:text-gray-900 underline"
                target="_blank"
                rel="noreferrer"
              >
                View in browser
              </a>
            </div>



            {/* Email Preview */}
            <div className="rounded-lg border border-gray-200 overflow-hidden bg-black">
              {report.templateImageUrl ? (
                // Show uploaded template image
                <div className="w-full bg-white">
                  <img 
                    src={report.templateImageUrl} 
                    alt="Email Template" 
                    className="w-full h-auto"
                  />
                </div>
              ) : (
                // Show default content when no template image
                <div className="w-full bg-black text-white p-8 min-h-[800px] flex flex-col items-center">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="text-orange-500 text-2xl font-bold mb-2">Great Daily Blog</div>
                    <div className="text-sm text-gray-400">HOME RENOVATION</div>
                  </div>

                  {/* Main Content */}
                  <div className="max-w-md text-center">
                    <div className="mb-6">
                      <div className="w-48 h-32 bg-gray-600 rounded mx-auto mb-4 flex items-center justify-center">
                        <span className="text-gray-400">🔨 Construction Tools</span>
                      </div>
                    </div>
                    
                    <h1 className="text-xl font-bold mb-4">
                      Renovating? Avoid costly mistakes with these expert tips! 🏠 ✨
                    </h1>
                    
                    <p className="text-gray-300 text-sm mb-6">
                      A successful home renovation isn't just about picking colors and materials—it's about careful planning and smart decision-making to avoid costly mistakes.
                    </p>
                    
                    <div className="text-left text-sm text-gray-300 mb-6">
                      <div className="mb-2">✅ In this blog, you'll discover:</div>
                      <div className="mb-1">🟢 The most overlooked steps in home renovation</div>
                      <div className="mb-1">🟢 How to budget wisely and avoid overspending</div>
                      <div className="mb-1">🟢 Key tips for choosing the right contractor</div>
                      <div className="mb-1">🟢 The top safety things for the job</div>
                    </div>
                    
                    <p className="text-gray-300 text-sm mb-6">
                      Whether you're upgrading elements or improving functionality, this step-by-step guide will help you steer clear of your dream home in a timely fashion.
                    </p>
                    
                    <div className="bg-orange-500 text-white px-8 py-3 rounded-lg font-medium mb-8 inline-block">
                      Read Full Story
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-auto">
                    <div className="text-center text-gray-400 text-sm mb-4">
                      <div className="mb-2">Latest stories</div>
                      <div className="mb-2">Are you ready for a journey through the most captivating narratives of the week? Our "Latest Week Stories" section is here to satisfy your thirst for knowledge, inspiration, and creativity.</div>
                      <div className="mb-4">
                        <strong>Navigating the Maze: A Guide to Choosing the Right Mortgage</strong>
                      </div>
                      <div className="mb-4">Read more</div>
                      <div className="mb-4">Great Daily Blog</div>
                      <div className="flex justify-center space-x-3">
                        <span>📧</span>
                        <span>📱</span>
                        <span>🌐</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case "subscriber-activity":
        return (
          <>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">Subscriber Activity</h3>
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <span>Export</span>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </div>
            <SubscriberTable rows={subscriberActivityData.length > 0 ? subscriberActivityData.map(item => ({
              email: item.email,
              opens: item.opens,
              clicks: item.clicks
            })) : []} />
          </>
        );

      case "link-activity":
        return (
          <>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium">Recipients link activity</h3>
              <Button variant="outline" size="sm" className="flex items-center space-x-1">
                <span>Export</span>
                <ChevronDown className="w-3 h-3" />
              </Button>
            </div>
            <LinkActivityTable rows={linkActivityData.length > 0 ? linkActivityData.map(item => ({
              label: item.label,
              url: item.url,
              uniqueClicks: item.uniqueClicks,
              totalClicks: item.totalClicks
            })) : []} />
          </>
        );

      case "location-data":
        // Comprehensive name to ISO3 mapping (case-insensitive)
        const nameToIso3: Record<string, string> = {
          "united states": "USA",
          "united states of america": "USA",
          "usa": "USA",
          "canada": "CAN",
          "united kingdom": "GBR",
          "uk": "GBR",
          "great britain": "GBR",
          "australia": "AUS",
          "singapore": "SGP",
          "italy": "ITA",
          "france": "FRA",
          "brazil": "BRA",
          "hong kong": "HKG",
          "germany": "DEU"
        };

        // Helper function to normalize country names to ISO3
        const asIso3 = (nameOrCode: string): string => {
          const normalized = nameOrCode.trim().toLowerCase();
          return nameToIso3[normalized] || nameOrCode.toUpperCase();
        };

        // Create lookup map with ISO3 codes
        const countryDataByISO = new Map<string, number>();
        report.geo.forEach(country => {
          const iso3 = asIso3(country.name);
          countryDataByISO.set(iso3, country.recipients);
          console.log(`Mapping: ${country.name} -> ${iso3} = ${country.recipients} recipients`);
        });

        console.log("Country data map:", Object.fromEntries(countryDataByISO));

        // Proper threshold scale (domain.length + 1 colors)
        const colorScale = scaleThreshold<number, string>()
          .domain([2, 3, 1000])
          .range(["#f3f4f6", "#34d399", "#10b981", "#059669"]); // 4 colors for 3 thresholds

        // Function to get color based on recipient count
        const getCountryColor = (countryISO: string) => {
          const count = countryDataByISO.get(countryISO);
          const color = count && count > 0 ? colorScale(count) : "#f3f4f6";
          if (count && count > 0) {
            console.log(`Country ${countryISO}: ${count} recipients -> color ${color}`);
          }
          return color;
        };

        return (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="bg-white border rounded-lg p-4">
                <h3 className="font-medium mb-4">Locations</h3>
                <div className="h-[420px] bg-gray-50 rounded relative overflow-hidden">
                  <ComposableMap
                    projection="geoEqualEarth"
                    projectionConfig={{ scale: 155 }}
                    height={420}
                    style={{ width: "100%" }}
                  >
                    <Geographies geography="https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json">
                      {({ geographies }: { geographies: any[] }) => {
                        // Debug: check what properties are available
                        if (geographies.length > 0) {
                          console.log("Topojson properties:", Object.keys(geographies[0].properties));
                        }
                        
                        return geographies.map((geo: any) => {
                          const props = geo.properties as any;
                          
                          // Use ISO3 if present, otherwise convert name to ISO3
                          const iso3 = props.ISO_A3 || props.iso_a3
                            ? String(props.ISO_A3 || props.iso_a3).toUpperCase()
                            : asIso3(String(props.name || ""));
                            
                          const countryName = String(props.name || "");
                          const recipients = countryDataByISO.get(iso3) ?? 0;
                          const fill = recipients > 0 ? colorScale(recipients) : "#f3f4f6";
                          
                          // Debug key countries
                          if (iso3 === "USA" || iso3 === "CAN" || iso3 === "GBR" || iso3 === "DEU") {
                            console.log(`Rendering ${countryName} (${iso3}): ${recipients} recipients, fill: ${fill}`);
                          }
                          
                          return (
                            <Geography
                              key={geo.rsmKey}
                              geography={geo}
                              style={{
                                default: { 
                                  fill: fill,
                                  outline: "none",
                                  stroke: "#D9E6DE",
                                  strokeWidth: 0.6
                                },
                                hover: { 
                                  fill: fill,
                                  outline: "none",
                                  filter: "brightness(0.95)",
                                  cursor: recipients > 0 ? "pointer" : "default"
                                },
                                pressed: { 
                                  fill: fill,
                                  outline: "none",
                                  filter: "brightness(0.9)"
                                }
                              }}
                              // title={recipients > 0 ? `${countryName}: ${recipients} recipients` : countryName}
                            />
                          );
                        });
                      }}
                    </Geographies>
                  </ComposableMap>
                  
                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white p-3 rounded shadow text-xs border">
                    <div className="font-medium mb-2">Recipients:</div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#059669" }}></div>
                      <span>1000+</span>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#10b981" }}></div>
                      <span>3+</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#34d399" }}></div>
                      <span>2+</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white border rounded-lg overflow-hidden">
              <div className="p-4 font-medium">Countries</div>
              <table className="w-full text-sm">
                <tbody>
                  {report.geo.map((c, i) => (
                    <tr key={i} className="border-t">
                      <td className="px-4 py-2">{c.name}</td>
                      <td className="px-4 py-2 text-right">{c.recipients}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      default:
        return null;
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

          {/* Report content */}
          <div className="pl-8 pr-6 py-6">
            <div className="text-sm text-slate-500 mb-2">
              Campaigns <span className="mx-1">›</span> Report
            </div>
            <h1 className="text-3xl font-semibold">{report.name}</h1>
            <div className="mt-1 text-slate-600 flex items-center gap-3">
              <span>Sent on {sent.toLocaleDateString()} {sent.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
            </div>

            {/* Action button */}
            <div className="mt-4 flex justify-end">
              <Button variant="outline" className="flex items-center space-x-1">
                <span>Actions</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </div>

            {/* Navigation tabs */}
            <div className="mt-6 border-b">
              <div className="flex gap-6 text-sm">
                <Tab 
                  label="Overview" 
                  active={activeTab === "overview"} 
                  onClick={() => setActiveTab("overview")} 
                />
                <Tab 
                  label="View email" 
                  active={activeTab === "view-email"} 
                  onClick={() => setActiveTab("view-email")} 
                />
                <Tab 
                  label="Subscriber activity" 
                  active={activeTab === "subscriber-activity"} 
                  onClick={() => setActiveTab("subscriber-activity")} 
                />
                <Tab 
                  label="Link activity" 
                  active={activeTab === "link-activity"} 
                  onClick={() => setActiveTab("link-activity")} 
                />
                <Tab 
                  label="Location data" 
                  active={activeTab === "location-data"} 
                  onClick={() => setActiveTab("location-data")} 
                />
              </div>
            </div>

            {/* Tab content */}
            <div className="mt-6">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}