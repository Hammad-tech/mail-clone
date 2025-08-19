import Layout from '../components/Layout';
import { useState } from 'react';

/**
 * Sites page.
 *
 * Contains tabs for managing landing pages and websites. Depending on the
 * selected tab the page displays either a call‑to‑action card or a list of
 * existing sites.
 */
export default function Sites() {
  const tabs = [
    { label: 'Landing pages', count: 0 },
    { label: 'Websites', count: 1 }
  ];
  const [active, setActive] = useState(0);
  // Example data for websites. In a real app this would be fetched from an API.
  const websites = [
    {
      name: 'loopstax',
      created: '2025-07-27',
      subscribed: 0,
      views: 0,
      image: 'https://images.unsplash.com/photo-1584697964404-afb7ae97f2f4?auto=format&fit=crop&w=600&q=60'
    }
  ];
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Sites</h1>
      <div className="flex space-x-4 mb-6 border-b border-gray-700 overflow-x-auto">
        {tabs.map((tab, idx) => (
          <button
            key={tab.label}
            onClick={() => setActive(idx)}
            className={`py-2 px-4 text-sm font-medium whitespace-nowrap flex items-center space-x-1 ${
              active === idx
                ? 'border-b-2 border-brand text-brand'
                : 'text-gray-400 hover:text-brand'
            }`}
          >
            <span>{tab.label}</span>
            <span className="ml-1 text-xs bg-gray-700 text-gray-300 px-1.5 py-0.5 rounded-full">
              {tab.count}
            </span>
          </button>
        ))}
      </div>
      {active === 0 ? (
        // Landing pages tab content
        <div className="flex flex-col lg:flex-row bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
          {/* Left: hero placeholder */}
          <div className="hidden lg:block lg:w-1/2 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60)' }}></div>
          {/* Right: content */}
          <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
            <h2 className="text-2xl font-semibold mb-4">Create your first landing page</h2>
            <p className="text-sm text-gray-400 mb-4">
              Engage new people and collect more sign‑ups using landing pages features and templates.
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 mb-6">
              <li>Signup forms to gather email addresses</li>
              <li>Content blocks to build interest</li>
              <li>Newsletter archives to promote content</li>
              <li>Contact forms to collect information</li>
              <li>Surveys and other blocks to drive engagement</li>
            </ul>
            <div className="flex space-x-4">
              <button className="px-6 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Create</button>
              <button className="px-6 py-2 bg-gray-700 text-gray-200 text-sm font-medium rounded-md hover:bg-gray-600">Learn more</button>
            </div>
          </div>
        </div>
      ) : (
        // Websites tab content
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex space-x-2">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm text-gray-200">Select all</span>
            </div>
            <button className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Create site</button>
          </div>
          {websites.map((site) => (
            <div key={site.name} className="border border-gray-700 rounded-lg bg-gray-800 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div className="flex items-start space-x-4 w-full sm:w-auto">
                <div className="w-24 h-16 bg-cover bg-center rounded-md" style={{ backgroundImage: `url(${site.image})` }}></div>
                <div>
                  <p className="text-lg font-medium text-gray-200 mb-1">{site.name}</p>
                  <p className="text-xs text-gray-400 mb-2">Created {site.created}</p>
                  <button className="px-3 py-1 bg-gray-700 text-gray-200 text-xs font-medium rounded-md hover:bg-gray-600">Overview</button>
                </div>
              </div>
              <div className="flex space-x-8 mt-4 sm:mt-0">
                <div className="text-sm text-gray-400">
                  <p className="text-xs text-gray-500">Subscribed</p>
                  <p className="text-gray-200">{site.subscribed}</p>
                </div>
                <div className="text-sm text-gray-400">
                  <p className="text-xs text-gray-500">Views</p>
                  <p className="text-gray-200">{site.views}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-between items-center text-sm text-gray-500 mt-4">
            <span>Showing 1 to {websites.length} of {websites.length} results</span>
            <div className="flex space-x-2">
              <button className="px-3 py-1 bg-gray-700 text-gray-500 rounded-md cursor-not-allowed">Previous</button>
              <button className="px-3 py-1 bg-gray-700 text-gray-500 rounded-md cursor-not-allowed">Next</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}