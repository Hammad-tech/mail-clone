import Layout from '../../components/Layout';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Fields() {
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
  // Sample fields data matching the screenshot
  const fields = [
    { name: 'Zip', type: 'TEXT', tag: '{$z_i_p}' },
    { name: 'State', type: 'TEXT', tag: '{$state}' },
    { name: 'Phone', type: 'TEXT', tag: '{$phone}' },
    { name: 'Name', type: 'TEXT', tag: '{$name}' },
    { name: 'Last name', type: 'TEXT', tag: '{$last_name}' },
    { name: 'Country', type: 'TEXT', tag: '{$country}' },
    { name: 'Company', type: 'TEXT', tag: '{$company}' },
    { name: 'City', type: 'TEXT', tag: '{$city}' }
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
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Fields</h2>
        <button className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Create field</button>
      </div>
      <div className="border border-gray-700 rounded-lg overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-800 text-gray-400">
            <tr>
              <th className="px-4 py-2 text-left">
                <input type="checkbox" />
              </th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Type</th>
              <th className="px-4 py-2 text-left">Tag</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {fields.map((field) => (
              <tr key={field.name} className="border-t border-gray-700 hover:bg-gray-800">
                <td className="px-4 py-2">
                  <input type="checkbox" />
                </td>
                <td className="px-4 py-2 text-gray-200">{field.name}</td>
                <td className="px-4 py-2 text-gray-200">{field.type}</td>
                <td className="px-4 py-2 text-gray-200">{field.tag}</td>
                <td className="px-4 py-2 text-gray-200">-</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-4 text-sm text-gray-500 border-t border-gray-700 flex justify-between">
          <span>Showing 1 to {fields.length} of {fields.length} results</span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1 bg-gray-800 rounded-md text-gray-500 cursor-not-allowed">Next</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}