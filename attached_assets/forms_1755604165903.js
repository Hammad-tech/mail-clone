import Layout from '../components/Layout';
import { useState } from 'react';

/**
 * Forms page.
 *
 * Provides navigation between different form types (pop‑ups, embedded forms,
 * promotions) and displays a call to action when no forms exist. Each tab
 * could eventually be its own page or component when extended.
 */
export default function Forms() {
  const tabs = [
    { label: 'Pop‑ups', count: 0 },
    { label: 'Embedded forms', count: 0 },
    { label: 'Promotions', count: 0 }
  ];
  const [active, setActive] = useState(0);
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Forms</h1>
      <div className="flex space-x-4 mb-4 border-b border-gray-700 overflow-x-auto">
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
      <div className="bg-gray-800 p-6 rounded-lg flex flex-col lg:flex-row items-center lg:items-start">
        {/* Placeholder screenshot */}
        <div className="hidden lg:block flex-1">
          <div className="w-full h-48 bg-gray-700 rounded-md"></div>
        </div>
        <div className="lg:ml-8 flex-1">
          <h2 className="text-2xl font-semibold mb-4">Create your first pop‑up</h2>
          <p className="text-sm text-gray-400 mb-4">
            Get subscriber sign‑ups when they are most engaged! Design pop‑ups and schedule when they appear.
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 mb-6">
            <li>Choose from several pop‑up types, including floating bars and slideboxes</li>
            <li>Determine pop‑up behaviour based on timing and scrolling</li>
            <li>Use pre‑designed templates to get started quickly</li>
          </ul>
          <div className="flex space-x-4">
            <button className="px-6 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">
              Create
            </button>
            <button className="px-6 py-2 bg-gray-700 text-gray-200 text-sm font-medium rounded-md hover:bg-gray-600">
              Learn more
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}