import Layout from '../../components/Layout';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function History() {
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
      <h2 className="text-xl font-semibold mb-4">History</h2>
      <div className="p-10 bg-gray-800 rounded-lg flex items-center justify-center">
        <p className="text-gray-400 text-lg">No subscribers history yet</p>
      </div>
    </Layout>
  );
}