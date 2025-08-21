import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface CampaignHeaderProps {
  campaignId: string;
  campaignName: string;
  sentDate: string;
  activeTab: string;
}

export function CampaignHeader({ campaignId, campaignName, sentDate, activeTab }: CampaignHeaderProps) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-4">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
        <Link href="/campaigns" className="hover:text-blue-600">Campaigns</Link>
        <span>›</span>
        <span>Report</span>
      </div>
      
      {/* Campaign title and date */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{campaignName}</h1>
          <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
            <span>📅</span>
            <span>Sent on {sentDate}</span>
          </div>
        </div>
        <Button variant="outline" className="flex items-center gap-1">
          Actions
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-6 border-b mb-6">
        <Link 
          href={`/campaign-report/${campaignId}`} 
          className={`pb-2 ${activeTab === 'overview' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-slate-600 hover:text-blue-600'}`}
        >
          Overview
        </Link>
        <Link 
          href={`/campaign-report/${campaignId}/view-email`} 
          className={`pb-2 ${activeTab === 'view-email' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-slate-600 hover:text-blue-600'}`}
        >
          View email
        </Link>
        <span className={`pb-2 cursor-pointer ${activeTab === 'subscriber-activity' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-slate-600 hover:text-blue-600'}`}>
          Subscriber activity
        </span>
        <Link 
          href={`/campaign-report/${campaignId}/link-activity`} 
          className={`pb-2 ${activeTab === 'link-activity' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-slate-600 hover:text-blue-600'}`}
        >
          Link activity
        </Link>
        <span className={`pb-2 cursor-pointer ${activeTab === 'location-data' ? 'text-blue-600 border-b-2 border-blue-600 font-medium' : 'text-slate-600 hover:text-blue-600'}`}>
          Location data
        </span>
      </div>
    </div>
  );
}