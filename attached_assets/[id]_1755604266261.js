import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import { useCampaigns } from '../../context/CampaignContext';
import { useState } from 'react';
import Link from 'next/link';
// Recharts components for charts
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid
} from 'recharts';

/**
 * Dynamic campaign report page.
 *
 * Displays detailed statistics for a single campaign, including an
 * overview with summary metrics and charts, the original email
 * content, subscriber activity, link performance and location data.
 */
export default function CampaignReport() {
  const router = useRouter();
  const { id } = router.query;
  const { campaigns } = useCampaigns();
  const [activeTab, setActiveTab] = useState('overview');

  // Find the campaign based on the dynamic route parameter
  const campaign = campaigns.find((c) => c.id === id);

  // If the campaign isn’t loaded yet (e.g. during first render) or not found
  if (!campaign) {
    return (
      <Layout>
        <p className="text-gray-400">Loading...</p>
      </Layout>
    );
  }

  // Derived statistics
  const openRate = ((campaign.opened / campaign.recipients) * 100).toFixed(2);
  const clickRate = ((campaign.clicks / campaign.recipients) * 100).toFixed(2);
  const ctor = campaign.opened > 0 ? ((campaign.clicks / campaign.opened) * 100).toFixed(2) : '0.00';
  const unsubRate = ((campaign.unsubscribed / campaign.recipients) * 100).toFixed(2);
  const hardBounceRate = ((campaign.hardBounce / campaign.recipients) * 100).toFixed(2);
  const softBounceRate = ((campaign.softBounce / campaign.recipients) * 100).toFixed(2);
  const spamRate = ((campaign.spamComplaints / campaign.recipients) * 100).toFixed(2);

  // Tab definitions
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'view-email', label: 'View email' },
    { id: 'subscriber-activity', label: 'Subscriber activity' },
    { id: 'link-activity', label: 'Link activity' },
    { id: 'location-data', label: 'Location data' }
  ];

  return (
    <Layout>
      <div className="flex flex-col space-y-4">
        {/* Header with campaign name and send date */}
        <div>
          <h1 className="text-3xl font-semibold mb-1">{campaign.name}</h1>
          <p className="text-sm text-gray-500 mb-4">Sent on {campaign.sentAt}</p>
          {/* Tabs */}
          <div className="flex space-x-4 border-b border-gray-800">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-brand text-brand'
                    : 'text-gray-400 hover:text-brand'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Summary metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Total emails sent</p>
                <p className="text-xl font-semibold text-gray-200">{campaign.recipients.toLocaleString()}</p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Opened</p>
                <p className="text-xl font-semibold text-gray-200">{campaign.opened.toLocaleString()} ({openRate}%)</p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Clicked</p>
                <p className="text-xl font-semibold text-gray-200">{campaign.clicks.toLocaleString()} ({clickRate}%)</p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Click to open rate</p>
                <p className="text-xl font-semibold text-gray-200">{ctor}%</p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Unsubscribed</p>
                <p className="text-xl font-semibold text-gray-200">{campaign.unsubscribed} ({unsubRate}%)</p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Hard bounce</p>
                <p className="text-xl font-semibold text-gray-200">{campaign.hardBounce} ({hardBounceRate}%)</p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Soft bounce</p>
                <p className="text-xl font-semibold text-gray-200">{campaign.softBounce} ({softBounceRate}%)</p>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Spam complaints</p>
                <p className="text-xl font-semibold text-gray-200">{campaign.spamComplaints} ({spamRate}%)</p>
              </div>
            </div>
            {/* Opens and clicks chart */}
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4">Opens and clicks for the first 24 hours</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={campaign.opensClicks24h} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="opens" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="clicks" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            {/* Reading environment and top email clients */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">Reading environment</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={Object.entries(campaign.readingEnvironment).map(([name, value]) => ({ name, value }))}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {Object.entries(campaign.readingEnvironment).map(([name], index) => (
                        <Cell key={`cell-${name}`} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <ul className="mt-4 space-y-1 text-sm text-gray-300">
                  {Object.entries(campaign.readingEnvironment).map(([name, value]) => (
                    <li key={name} className="flex justify-between">
                      <span>{name}</span>
                      <span>{value}%</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 flex flex-col">
                <h3 className="text-lg font-semibold mb-4">Top email clients</h3>
                <table className="text-sm text-gray-300">
                  <thead>
                    <tr className="text-left">
                      <th className="pb-2">Email client</th>
                      <th className="pb-2">Subscribers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaign.topEmailClients.map((client) => (
                      <tr key={client.client} className="border-t border-gray-700">
                        <td className="py-1 pr-4">{client.client}</td>
                        <td className="py-1">{client.subscribers}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Link activity summary within overview */}
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Link activity</h3>
                <Link href="#link-activity" className="text-sm text-brand hover:underline" onClick={() => setActiveTab('link-activity')}>
                  All activity
                </Link>
              </div>
              <table className="w-full text-sm text-gray-300">
                <thead>
                  <tr className="text-left">
                    <th className="pb-2">Top links</th>
                    <th className="pb-2">Unique clicks</th>
                    <th className="pb-2">Total clicks</th>
                  </tr>
                </thead>
                <tbody>
                  {campaign.linkActivity.slice(0, 5).map((link) => (
                    <tr key={link.link} className="border-t border-gray-700 hover:bg-gray-700">
                      <td className="py-1 pr-4 max-w-xs overflow-hidden overflow-ellipsis whitespace-nowrap">
                        <a href={link.link} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                          {link.link}
                        </a>
                      </td>
                      <td className="py-1 pr-4">{link.uniqueClicks}</td>
                      <td className="py-1">{link.totalClicks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'view-email' && (
          <div className="space-y-6">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              <h2 className="text-lg font-semibold mb-4">Details</h2>
              <table className="text-sm text-gray-300">
                <tbody>
                  <tr>
                    <td className="pr-4 py-1 text-gray-500">Subject</td>
                    <td className="py-1">🧱 Planning a Home Renovation? Don’t Start Without This!</td>
                  </tr>
                  <tr>
                    <td className="pr-4 py-1 text-gray-500">Sender</td>
                    <td className="py-1">Great Daily Blog (newsletter@greatdailyblog.com)</td>
                  </tr>
                  <tr>
                    <td className="pr-4 py-1 text-gray-500">Language</td>
                    <td className="py-1">English</td>
                  </tr>
                </tbody>
              </table>
              <div className="mt-4">
                <input
                  type="text"
                  readOnly
                  value={`https://preview.mailerlite.io/preview/1396772/emails/${campaign.id}`}
                  className="w-full bg-gray-700 border border-gray-600 text-sm text-gray-300 py-2 px-3 rounded-md"
                />
                <button className="mt-2 px-4 py-2 bg-gray-700 text-gray-200 text-sm rounded-md hover:bg-gray-600">
                  Copy URL
                </button>
              </div>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 overflow-auto">
              {/* Render the HTML content of the email using dangerouslySetInnerHTML. */}
              <div
                className="max-w-full"
                dangerouslySetInnerHTML={{ __html: campaign.emailContent }}
              ></div>
            </div>
          </div>
        )}

        {activeTab === 'subscriber-activity' && (
          <div className="space-y-4">
            {/* Actions and search bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
              <div className="flex space-x-2">
                <select className="bg-gray-800 border border-gray-700 text-gray-300 text-sm py-2 px-3 rounded-md">
                  <option value="">Please select</option>
                  <option value="resend">Resend</option>
                  <option value="delete">Delete</option>
                </select>
                <select className="bg-gray-800 border border-gray-700 text-gray-300 text-sm py-2 px-3 rounded-md">
                  <option value="">Actions</option>
                  <option value="unsubscribe">Unsubscribe</option>
                </select>
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Search for subscriber"
                  className="bg-gray-800 border border-gray-700 text-gray-300 text-sm py-2 px-3 rounded-md"
                />
                <button className="px-3 py-2 bg-gray-800 text-gray-300 text-sm rounded-md hover:bg-gray-700">
                  Toggle columns
                </button>
              </div>
            </div>
            {/* Subscriber table */}
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-gray-300">
                <thead className="bg-gray-800 text-gray-400">
                  <tr>
                    <th className="p-2 text-left"><input type="checkbox" /></th>
                    <th className="p-2 text-left">Email</th>
                    <th className="p-2 text-left">Opens</th>
                    <th className="p-2 text-left">Clicks</th>
                  </tr>
                </thead>
                <tbody>
                  {campaign.subscriberActivity.map((sub, index) => (
                    <tr key={sub.email} className="border-t border-gray-700 hover:bg-gray-800">
                      <td className="p-2"><input type="checkbox" /></td>
                      <td className="p-2 text-brand whitespace-nowrap">{sub.email}</td>
                      <td className="p-2">{sub.opens}</td>
                      <td className="p-2">{sub.clicks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
              <span>Showing 1 to {campaign.subscriberActivity.length} of {campaign.subscriberActivity.length} results</span>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Previous</button>
                <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Next</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'link-activity' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Recipients link activity</h2>
              <button className="px-4 py-2 bg-gray-800 text-gray-300 text-sm rounded-md hover:bg-gray-700">Export</button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-gray-300">
                <thead className="bg-gray-800 text-gray-400">
                  <tr className="text-left">
                    <th className="p-2">Link</th>
                    <th className="p-2">Unique clicks</th>
                    <th className="p-2">Total clicks</th>
                  </tr>
                </thead>
                <tbody>
                  {campaign.linkActivity.map((link) => (
                    <tr key={link.link} className="border-t border-gray-700 hover:bg-gray-800">
                      <td className="p-2 max-w-xs overflow-hidden overflow-ellipsis whitespace-nowrap">
                        <a href={link.link} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                          {link.link}
                        </a>
                      </td>
                      <td className="p-2">{link.uniqueClicks}</td>
                      <td className="p-2">{link.totalClicks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
              <span>Showing 1 to {campaign.linkActivity.length} of {campaign.linkActivity.length} results</span>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Previous</button>
                <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Next</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'location-data' && (
          <div className="space-y-6">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              <h2 className="text-lg font-semibold mb-4">Locations</h2>
              {/* Replace the src below with an actual world map graphic if available */}
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/World_map_-_low_resolution_gray.svg/1024px-World_map_-_low_resolution_gray.svg.png"
                alt="World map"
                className="w-full h-auto mb-4"
              />
              <p className="text-sm text-gray-400 mb-2">Recipients:</p>
              <div className="flex space-x-4 text-sm text-gray-400">
                <div className="flex items-center space-x-1"><span className="block w-3 h-3 bg-brand rounded-sm"></span><span>1000</span></div>
                <div className="flex items-center space-x-1"><span className="block w-3 h-3 bg-brand/80 rounded-sm"></span><span>3+</span></div>
                <div className="flex items-center space-x-1"><span className="block w-3 h-3 bg-brand/50 rounded-sm"></span><span>2+</span></div>
              </div>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-4">Countries</h3>
              <table className="min-w-full text-sm text-gray-300">
                <tbody>
                  {campaign.locationData.map((loc) => (
                    <tr key={loc.country} className="border-t border-gray-700">
                      <td className="py-1 pr-4">{loc.country}</td>
                      <td className="py-1">{loc.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}