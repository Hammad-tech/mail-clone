import Layout from '../components/Layout';
import Link from 'next/link';
import { useCampaigns } from '../context/CampaignContext';
import { ChevronRight } from 'lucide-react';

/**
 * Campaigns page.
 *
 * When there are no campaigns the user is prompted to create one with a
 * clear call to action. A short list of features outlines why campaigns are
 * valuable. Once campaigns exist this page could list them instead.
 */
export default function Campaigns() {
  const { campaigns } = useCampaigns();

  // If there are no campaigns yet, encourage the user to create one.
  if (!campaigns || campaigns.length === 0) {
    return (
      <Layout>
        <h1 className="text-3xl font-semibold mb-6">Campaigns</h1>
        <div className="p-8 bg-gray-800 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">Create your first campaign</h2>
          <p className="text-sm text-gray-400 mb-6">
            Pick any editor and design a campaign in minutes, then enhance it with these advanced features:
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 mb-6">
            <li>A/B testing makes it easy to find which elements work best</li>
            <li>Auto resend gives subscribers a second chance to open</li>
            <li>RSS campaigns automatically send emails with new content updates</li>
            <li>Pre‑designed templates let you craft emails that match your goals</li>
            <li>Surveys, dynamic content and social media blocks increase engagement</li>
          </ul>
          {/* Link to admin panel create campaign or to a dedicated form. For now we link to /admin. */}
          <Link href="/admin" className="inline-block px-6 py-2 bg-brand text-black font-medium rounded-md hover:bg-brand-dark transition">
            Create
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Campaigns</h1>
      {/* Campaign table header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 bg-gray-800 rounded-md text-gray-400 text-sm hover:bg-gray-700 hover:text-gray-200">Sent {campaigns.length}</button>
          {/* Additional status tabs could go here (Drafts, Outbox) */}
        </div>
        <Link href="/admin" className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">
          New campaign
        </Link>
      </div>
      {/* Campaigns list */}
      <div className="space-y-4">
        {campaigns.map((campaign) => {
          const openRate = ((campaign.opened / campaign.recipients) * 100).toFixed(2);
          const clickRate = ((campaign.clicks / campaign.recipients) * 100).toFixed(2);
          const ctor = campaign.opened > 0 ? ((campaign.clicks / campaign.opened) * 100).toFixed(2) : 0;
          return (
            <div key={campaign.id} className="border border-gray-700 bg-gray-800 rounded-lg p-4 flex flex-col md:flex-row justify-between items-start md:items-center">
              <div className="flex items-start space-x-4 w-full md:w-auto">
                {/* Thumbnail placeholder */}
                <div className="w-24 h-16 bg-gray-700 rounded-md overflow-hidden">
                  {/* If you have thumbnails associated with campaigns, display them here. */}
                </div>
                <div>
                  <p className="text-lg font-medium text-gray-200 mb-1">{campaign.name}</p>
                  <p className="text-xs text-gray-500 mb-2">
                    {campaign.type} • Sent {campaign.sentAt.split(' ')[0]}
                  </p>
                  <Link href={`/campaigns/${campaign.id}`} className="inline-block px-3 py-1 bg-gray-700 text-gray-200 text-xs font-medium rounded-md hover:bg-gray-600">
                    View report
                  </Link>
                </div>
              </div>
              <div className="flex space-x-8 mt-4 md:mt-0">
                <div className="text-sm text-gray-400">
                  <p className="text-xs text-gray-500">Recipients</p>
                  <p className="text-gray-200">{campaign.recipients.toLocaleString()}</p>
                </div>
                <div className="text-sm text-gray-400">
                  <p className="text-xs text-gray-500">Opened</p>
                  <p className="text-gray-200">{openRate}%</p>
                </div>
                <div className="text-sm text-gray-400">
                  <p className="text-xs text-gray-500">Clicked</p>
                  <p className="text-gray-200">{clickRate}%</p>
                </div>
                <div className="text-sm text-gray-400">
                  <p className="text-xs text-gray-500">CTOR</p>
                  <p className="text-gray-200">{ctor}%</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}