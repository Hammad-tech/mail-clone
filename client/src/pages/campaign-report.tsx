import { useState } from "react";
import { useParams } from "wouter";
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
import { CampaignHeader } from "@/components/campaign/campaign-header";



export default function CampaignReportPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");
  
  const { data: report, isLoading } = useQuery<CampaignReport>({
    queryKey: ["/api/campaigns", id, "report"],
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
                    <span>1</span>
                  </div>
                  <span className="font-medium">0.01%</span>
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
                    <span>0</span>
                  </div>
                  <span className="font-medium">0%</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-slate-500 flex items-center gap-1">
                    <span>Social interactions</span>
                    <span className="text-[10px]">👤</span>
                    <span>0</span>
                  </div>
                  <span className="font-medium">0%</span>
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
                <ReadingEnvironment env={report.env} />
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
                <LinkActivityTable rows={report.links} />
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
          <div className="bg-white border rounded-lg p-4">
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-slate-500">Subject</div>
                <div>🧰 Planning a Home Renovation? Don't Start Without This!</div>
              </div>
              <div>
                <div className="text-slate-500">Sender</div>
                <div>Great daily Blog (newsletter@greatdailyblog.com)</div>
              </div>
              <div>
                <div className="text-slate-500">Language</div>
                <div>English</div>
              </div>
            </div>

            <div className="mt-4 border rounded-lg overflow-hidden">
              <iframe 
                title="email" 
                srcDoc={report.emailHtml} 
                className="w-full h-[1200px] bg-black" 
              />
            </div>
          </div>
        );

      case "subscriber-activity":
        return <SubscriberTable rows={report.recipientsSample} />;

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
            <LinkActivityTable rows={report.links} />
          </>
        );

      case "location-data":
        return (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="h-[420px] border rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                Interactive Map (World Geography Data)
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
    <div className="min-h-screen max-h-screen flex bg-gray-50">
      <div className="hidden lg:block fixed left-0 top-0 h-full">
        <Sidebar />
      </div>

      <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
        <Header />

        <CampaignHeader 
          campaignId={id || ''}
          campaignName={report.name}
          sentDate={sent.toLocaleDateString() + ' ' + sent.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          activeTab="overview"
        />

        <div className="px-4 sm:px-6 lg:px-8">
          {activeTab === "overview" && (
            <>
              {/* KPIs - Exact MailerLite layout */}
              <div className="bg-white border rounded-lg p-6">
                {/* Total emails sent - full width */}
                <div className="mb-6">
                  <div className="text-slate-500 text-sm">Total emails sent</div>
                  <div className="text-4xl font-semibold tracking-tight">{report.totals.sent.toLocaleString()}</div>
                </div>
                
                {/* Three metrics in horizontal row */}
                <div className="grid grid-cols-3 gap-8 mb-6">
                  <div className="border-r border-gray-200 pr-8">
                    <div className="text-slate-500 text-sm mb-1 flex items-center gap-1">
                      <span>Opened</span>
                      <span className="text-[10px]">👤</span>
                      <span>{report.totals.opened.toLocaleString()}</span>
                    </div>
                    <div className="text-2xl font-semibold mb-2">{report.totals.openedPct}%</div>
                    <Bar pct={report.totals.openedPct} colorClass="bg-emerald-500" />
                  </div>
                  <div className="border-r border-gray-200 pr-8">
                    <div className="text-slate-500 text-sm mb-1 flex items-center gap-1">
                      <span>Clicked</span>
                      <span className="text-[10px]">👤</span>
                      <span>{report.totals.clicked}</span>
                    </div>
                    <div className="text-2xl font-semibold mb-2">{report.totals.clickedPct}%</div>
                    <Bar pct={report.totals.clickedPct} colorClass="bg-blue-500" />
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm mb-1">Click to open rate</div>
                    <div className="text-2xl font-semibold mb-2">{report.totals.ctorPct}%</div>
                    <Bar pct={report.totals.ctorPct} colorClass="bg-violet-500" />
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
                      <span>{report.totals.unsub}</span>
                    </div>
                    <span className="font-medium">{report.totals.unsubPct}%</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <div className="text-slate-500 flex items-center gap-1">
                      <span>Hard bounce</span>
                      <span className="text-[10px]">👤</span>
                      <span>{report.totals.hardBounce.toLocaleString()}</span>
                    </div>
                    <span className="font-medium">{report.totals.hardBouncePct}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <div className="text-slate-500 flex items-center gap-1">
                      <span>Spam</span>
                      <span className="text-[10px]">👤</span>
                      <span>{report.totals.spam}</span>
                    </div>
                    <span className="font-medium">{report.totals.spamPct}%</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <div className="text-slate-500 flex items-center gap-1">
                      <span>Soft bounce</span>
                      <span className="text-[10px]">👤</span>
                      <span>{report.totals.softBounce}</span>
                    </div>
                    <span className="font-medium">{report.totals.softBouncePct}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-slate-500">Forwards</div>
                    <span className="font-medium">{report.totals.forwards}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-slate-500">Click to open rate</div>
                    <span className="font-medium">{report.totals.ctorPct}%</span>
                  </div>
                </div>
              </div>

              {/* Charts and tables */}
              <div className="grid lg:grid-cols-2 gap-6 mt-6">
                <OpensClicksChart data={report.opens} />
                <ReadingEnvironment env={report.readingEnvironment} />
              </div>

              <div className="grid lg:grid-cols-2 gap-6 mt-6">
                <TopEmailClientsTable rows={report.emailClients} />
                <LinkActivityTable rows={report.linkActivity} />
              </div>

              <div className="mt-6">
                <SubscriberTable rows={report.subscriberActivity} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}