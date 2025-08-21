import { useState } from "react";
import { useParams } from "wouter";
import { getReport } from "@/lib/fake-api";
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
  const report = getReport();
  const sent = new Date(report.sentAtISO);
  const t = report.totals;

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <>
            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-200 rounded-lg overflow-hidden">
              <div className="bg-white">
                <StatKPI title="Total emails sent" value={<span>{t.sent.toLocaleString()}</span>} />
              </div>
              <div className="bg-white">
                <StatKPI title="Opened" value={<span>{t.openedPct}%</span>} right={<Bar pct={t.openedPct} />} />
              </div>
              <div className="bg-white">
                <StatKPI title="Clicked" value={<span>{t.clickedPct}%</span>} right={<Bar pct={t.clickedPct} colorClass="bg-blue-500" />} />
              </div>
              <div className="bg-white">
                <StatKPI title="Click to open rate" value={<span>{t.ctorPct}%</span>} right={<Bar pct={t.ctorPct} colorClass="bg-violet-500" />} />
              </div>
            </div>

            {/* Second line metrics */}
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="bg-white border rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-slate-500">Unsubscribed</div>
                    <div className="font-medium">{t.unsub} <span className="text-slate-500">• {t.unsubPct}%</span></div>
                  </div>
                  <div>
                    <div className="text-slate-500">Hard bounce</div>
                    <div className="font-medium">{t.hardBounce.toLocaleString()} <span className="text-slate-500">• {t.hardBouncePct}%</span></div>
                  </div>
                  <div>
                    <div className="text-slate-500">Spam complaints</div>
                    <div className="font-medium">1 <span className="text-slate-500">• 0.01%</span></div>
                  </div>
                  <div>
                    <div className="text-slate-500">Soft bounce</div>
                    <div className="font-medium">{t.softBounce.toLocaleString()} <span className="text-slate-500">• {t.softBouncePct}%</span></div>
                  </div>
                  <div>
                    <div className="text-slate-500">Forwarded</div>
                    <div className="font-medium">0 <span className="text-slate-500">• 0%</span></div>
                  </div>
                  <div>
                    <div className="text-slate-500">Social interactions</div>
                    <div className="font-medium">0 <span className="text-slate-500">• 0%</span></div>
                  </div>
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
                <h3 className="font-medium">Reading environment</h3>
                <ReadingEnvironment env={report.env} />
              </div>
              <div className="bg-white border rounded-lg p-4">
                <h3 className="font-medium">Top email clients</h3>
                <TopEmailClientsTable rows={report.clients.slice(0, 10)} />
              </div>
            </div>

            {/* Links */}
            <div className="mt-6 bg-white border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Link activity</h3>
                <Button variant="outline" size="sm">All activity</Button>
              </div>
              <div className="mt-3">
                <LinkActivityTable rows={report.links} />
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
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 lg:ml-64 overflow-auto min-w-0">
          {/* Header */}
          <Header />

          {/* Report content */}
          <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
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