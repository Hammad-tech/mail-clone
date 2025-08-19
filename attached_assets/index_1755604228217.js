import Layout from '../../components/Layout';
import Link from 'next/link';
import { useRouter } from 'next/router';

/**
 * Subscribers overview page.
 *
 * Displays a list of all subscribers along with controls for filtering,
 * searching and bulk actions. Additional pages for segments, groups and
 * other subscriber management tasks live under the `/subscribers` route.
 */
export default function Subscribers() {
  const router = useRouter();
  const basePath = '/subscribers';
  const tabs = [
    { label: 'All subscribers', href: basePath },
    { label: 'Segments', href: `${basePath}/segments` },
    { label: 'Groups', href: `${basePath}/groups` },
    { label: 'Fields', href: `${basePath}/fields` },
    { label: 'Stats', href: `${basePath}/stats` },
    { label: 'Clean up inactive', href: `${basePath}/cleanup` },
    { label: 'History', href: `${basePath}/history` }
  ];
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Subscribers</h1>
      {/* Tabs */}
      <div className="flex border-b border-gray-700 mb-4 overflow-x-auto">
        {tabs.map(({ label, href }) => {
          const active = router.pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`px-4 py-2 whitespace-nowrap text-sm font-medium ${
                active
                  ? 'border-b-2 border-brand text-brand'
                  : 'text-gray-400 hover:text-brand'
              }`}
            >
              {label}
            </Link>
          );
        })}
      </div>
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0 mb-4">
        <select className="w-full md:w-48 bg-gray-800 border border-gray-700 text-gray-200 text-sm py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand">
          <option>Choose a filter</option>
          <option>Subscribed</option>
          <option>Unsubscribed</option>
        </select>
        <input
          type="text"
          placeholder="Search by email, name, or company"
          className="flex-1 bg-gray-800 border border-gray-700 text-sm text-gray-200 py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
        />
        <button className="bg-brand text-black text-sm font-medium px-4 py-2 rounded-md hover:bg-brand-dark">Add subscribers</button>
      </div>
      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-800 text-gray-400">
            <tr>
              <th className="px-4 py-2 text-left">
                <input type="checkbox" />
              </th>
              <th className="px-4 py-2 text-left">Subscriber</th>
              <th className="px-4 py-2 text-left">Sent</th>
              <th className="px-4 py-2 text-left">Opens</th>
              <th className="px-4 py-2 text-left">Clicks</th>
              <th className="px-4 py-2 text-left">Subscribed</th>
            </tr>
          </thead>
          <tbody>
            {/* Example row */}
            <tr className="border-t border-gray-700 hover:bg-gray-800">
              <td className="px-4 py-2">
                <input type="checkbox" />
              </td>
              <td className="px-4 py-2 text-gray-200">
                <p className="font-medium">subscriber@example.com</p>
                <p className="text-xs text-gray-500">Name</p>
              </td>
              <td className="px-4 py-2 text-gray-200">0</td>
              <td className="px-4 py-2 text-gray-200">0</td>
              <td className="px-4 py-2 text-gray-200">0</td>
              <td className="px-4 py-2 text-gray-200">2025-07-27 10:09:03</td>
            </tr>
          </tbody>
        </table>
        <div className="p-4 text-sm text-gray-500 border-t border-gray-700 flex justify-between">
          <span>Showing 1 to 1 of 1 results</span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Next</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}