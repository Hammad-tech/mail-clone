import { useState } from 'react';
import Layout from '../components/Layout';
import { useCampaigns } from '../context/CampaignContext';

/**
 * Admin page.
 *
 * Provides a simple interface to view and edit existing campaigns and to
 * create new ones. There is no authentication; the page is accessible
 * via /admin and should be used for learning purposes only. Changes are
 * stored in React state and do not persist after a page refresh.
 */
export default function Admin() {
  const { campaigns, updateCampaign, createCampaign } = useCampaigns();
  // Local state for creating a new campaign
  const [newCampaign, setNewCampaign] = useState({
    id: '',
    name: '',
    sentAt: '',
    type: 'Regular',
    recipients: 0,
    opened: 0,
    clicks: 0,
    unsubscribed: 0,
    hardBounce: 0,
    softBounce: 0,
    spamComplaints: 0
  });

  // Helper to handle field changes for existing campaigns
  const handleChange = (id, field, value) => {
    // Coerce numeric fields to numbers
    const numericFields = ['recipients', 'opened', 'clicks', 'unsubscribed', 'hardBounce', 'softBounce', 'spamComplaints'];
    const parsedValue = numericFields.includes(field) ? Number(value) : value;
    updateCampaign(id, { [field]: parsedValue });
  };

  // Handler to create a new campaign
  const handleCreate = () => {
    if (!newCampaign.id || !newCampaign.name) return;
    // Derive open/click arrays and other fields with sensible defaults
    createCampaign({
      ...newCampaign,
      opensClicks24h: [],
      readingEnvironment: { Desktop: 0, Mobile: 0, Webmail: 100 },
      topEmailClients: [],
      linkActivity: [],
      subscriberActivity: [],
      locationData: [],
      emailContent: '<p>New campaign</p>'
    });
    // Reset new campaign form
    setNewCampaign({
      id: '',
      name: '',
      sentAt: '',
      type: 'Regular',
      recipients: 0,
      opened: 0,
      clicks: 0,
      unsubscribed: 0,
      hardBounce: 0,
      softBounce: 0,
      spamComplaints: 0
    });
  };

  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Admin Panel</h1>
      <p className="text-sm text-gray-400 mb-6">
        Edit your campaigns or create new ones. Changes are reflected
        immediately in the dashboard and report pages.
      </p>
      {/* Existing campaigns */}
      <div className="space-y-8 mb-12">
        {campaigns.map((campaign) => (
          <div key={campaign.id} className="border border-gray-700 bg-gray-800 rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-200 mb-2">Edit {campaign.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-name`}>Name</label>
                <input
                  id={`${campaign.id}-name`}
                  type="text"
                  value={campaign.name}
                  onChange={(e) => handleChange(campaign.id, 'name', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-sentAt`}>Sent at</label>
                <input
                  id={`${campaign.id}-sentAt`}
                  type="datetime-local"
                  value={campaign.sentAt}
                  onChange={(e) => handleChange(campaign.id, 'sentAt', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-recipients`}>Recipients</label>
                <input
                  id={`${campaign.id}-recipients`}
                  type="number"
                  value={campaign.recipients}
                  onChange={(e) => handleChange(campaign.id, 'recipients', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-opened`}>Opened</label>
                <input
                  id={`${campaign.id}-opened`}
                  type="number"
                  value={campaign.opened}
                  onChange={(e) => handleChange(campaign.id, 'opened', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-clicks`}>Clicks</label>
                <input
                  id={`${campaign.id}-clicks`}
                  type="number"
                  value={campaign.clicks}
                  onChange={(e) => handleChange(campaign.id, 'clicks', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-unsubscribed`}>Unsubscribed</label>
                <input
                  id={`${campaign.id}-unsubscribed`}
                  type="number"
                  value={campaign.unsubscribed}
                  onChange={(e) => handleChange(campaign.id, 'unsubscribed', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-hardBounce`}>Hard bounce</label>
                <input
                  id={`${campaign.id}-hardBounce`}
                  type="number"
                  value={campaign.hardBounce}
                  onChange={(e) => handleChange(campaign.id, 'hardBounce', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-softBounce`}>Soft bounce</label>
                <input
                  id={`${campaign.id}-softBounce`}
                  type="number"
                  value={campaign.softBounce}
                  onChange={(e) => handleChange(campaign.id, 'softBounce', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1" htmlFor={`${campaign.id}-spamComplaints`}>Spam complaints</label>
                <input
                  id={`${campaign.id}-spamComplaints`}
                  type="number"
                  value={campaign.spamComplaints}
                  onChange={(e) => handleChange(campaign.id, 'spamComplaints', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* New campaign creation form */}
      <div className="border border-gray-700 bg-gray-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-200 mb-4">Create new campaign</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-id">ID (slug)</label>
            <input
              id="new-id"
              type="text"
              value={newCampaign.id}
              onChange={(e) => setNewCampaign({ ...newCampaign, id: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-name">Name</label>
            <input
              id="new-name"
              type="text"
              value={newCampaign.name}
              onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-sentAt">Sent at</label>
            <input
              id="new-sentAt"
              type="datetime-local"
              value={newCampaign.sentAt}
              onChange={(e) => setNewCampaign({ ...newCampaign, sentAt: e.target.value })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-recipients">Recipients</label>
            <input
              id="new-recipients"
              type="number"
              value={newCampaign.recipients}
              onChange={(e) => setNewCampaign({ ...newCampaign, recipients: Number(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-opened">Opened</label>
            <input
              id="new-opened"
              type="number"
              value={newCampaign.opened}
              onChange={(e) => setNewCampaign({ ...newCampaign, opened: Number(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-clicks">Clicks</label>
            <input
              id="new-clicks"
              type="number"
              value={newCampaign.clicks}
              onChange={(e) => setNewCampaign({ ...newCampaign, clicks: Number(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-unsubscribed">Unsubscribed</label>
            <input
              id="new-unsubscribed"
              type="number"
              value={newCampaign.unsubscribed}
              onChange={(e) => setNewCampaign({ ...newCampaign, unsubscribed: Number(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-hardBounce">Hard bounce</label>
            <input
              id="new-hardBounce"
              type="number"
              value={newCampaign.hardBounce}
              onChange={(e) => setNewCampaign({ ...newCampaign, hardBounce: Number(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-softBounce">Soft bounce</label>
            <input
              id="new-softBounce"
              type="number"
              value={newCampaign.softBounce}
              onChange={(e) => setNewCampaign({ ...newCampaign, softBounce: Number(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1" htmlFor="new-spamComplaints">Spam complaints</label>
            <input
              id="new-spamComplaints"
              type="number"
              value={newCampaign.spamComplaints}
              onChange={(e) => setNewCampaign({ ...newCampaign, spamComplaints: Number(e.target.value) })}
              className="w-full bg-gray-700 border border-gray-600 text-gray-200 text-sm py-2 px-3 rounded-md"
            />
          </div>
        </div>
        <button
          onClick={handleCreate}
          className="mt-4 px-6 py-2 bg-brand text-black font-medium rounded-md hover:bg-brand-dark"
        >
          Create campaign
        </button>
      </div>
    </Layout>
  );
}