import Layout from '../../components/Layout';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Cleanup() {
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
      <h2 className="text-xl font-semibold mb-4">Clean up inactive</h2>
      <div className="p-6 bg-gray-800 rounded-lg space-y-6">
        <p className="text-sm text-gray-400">
          Inactive subscribers are people who have either never opened an email from you or have previously opened an email from you but haven't opened one in more than 6 months (or the specified duration you set).
        </p>
        <p className="text-sm text-gray-400">
          Before you unsubscribe your inactive subscribers, you can try a win‑back campaign. For those that remain inactive, we highly recommend that you remove these email addresses to maintain healthy deliverability and optimal performance.
        </p>
        <div className="bg-gray-700 rounded-lg p-6">
          <p className="text-sm text-gray-200 mb-4">This list contains inactive subscribers</p>
          <p className="text-4xl font-semibold text-center mb-6">0</p>
          <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 mb-4">
            <select className="w-full sm:w-48 bg-gray-800 border border-gray-700 text-gray-200 text-sm py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand">
              <option>Inactive for last 6 months</option>
              <option>Inactive for last 12 months</option>
              <option>Inactive for last 24 months</option>
            </select>
            <select className="w-full sm:w-48 bg-gray-800 border border-gray-700 text-gray-200 text-sm py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand">
              <option>Sent more than 10 emails</option>
              <option>Sent more than 5 emails</option>
              <option>Sent more than 20 emails</option>
            </select>
          </div>
          <button className="px-6 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Unsubscribe inactive</button>
        </div>
      </div>
    </Layout>
  );
}