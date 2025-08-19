import Layout from '../../components/Layout';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Stats() {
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
      <h2 className="text-xl font-semibold mb-4">Stats</h2>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* List growth chart */}
        <div className="p-6 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">List growth</h3>
          <div className="h-40 flex items-end space-x-2 mb-4">
            {['March', 'April', 'May', 'June', 'July', 'August'].map((month, idx) => (
              <div key={month} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-brand rounded-t-md"
                  style={{ height: `${idx < 3 ? 5 : 60}%` }}
                ></div>
                <span className="mt-1 text-xs text-gray-500 hidden md:block">{month}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500">New subscribers each month</p>
        </div>
        {/* Pie chart placeholder */}
        <div className="p-6 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Reading environment</h3>
          {/* Simple pie using CSS: three segments with equal values */}
          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <circle r="16" cx="16" cy="16" fill="transparent" strokeWidth="32" strokeDasharray="33.33 66.67" stroke="currentColor" className="text-brand" />
              <circle r="16" cx="16" cy="16" fill="transparent" strokeWidth="32" strokeDasharray="33.33 66.67" strokeDashoffset="-33.33" stroke="currentColor" className="text-gray-600" />
              <circle r="16" cx="16" cy="16" fill="transparent" strokeWidth="32" strokeDasharray="33.33 66.67" strokeDashoffset="-66.66" stroke="currentColor" className="text-gray-500" />
            </svg>
          </div>
          <div className="flex justify-around text-sm text-gray-400">
            <div className="flex items-center space-x-1">
              <span className="inline-block w-3 h-3 bg-brand rounded-sm"></span>
              <span>Desktop 33.33%</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="inline-block w-3 h-3 bg-gray-600 rounded-sm"></span>
              <span>Mobile 33.33%</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="inline-block w-3 h-3 bg-gray-500 rounded-sm"></span>
              <span>Webmail 33.33%</span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Subscriber engagement card */}
        <div className="p-6 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Subscriber engagement</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="flex items-center justify-between">
              <span>Read never</span>
              <span>0%</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Read sometimes</span>
              <span>0%</span>
            </li>
            <li className="flex items-center justify-between">
              <span>Read often</span>
              <span>0%</span>
            </li>
          </ul>
        </div>
        {/* Top domains and clients */}
        <div className="p-6 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Top domains</h3>
          <ul className="space-y-2 text-sm text-gray-400 mb-6">
            <li className="flex items-center justify-between">
              <span>gmail.com</span>
              <span>100%</span>
            </li>
          </ul>
          <h3 className="text-lg font-semibold mb-4">Top email clients</h3>
          <p className="text-sm text-gray-500">Top email clients are still unknown.</p>
        </div>
      </div>
    </Layout>
  );
}