import Layout from '../components/Layout';
import { CheckCircle } from 'lucide-react';

/**
 * Dashboard page.
 *
 * This page presents a high‑level overview of the user's account. It
 * contains a quick start checklist and placeholder sections for metrics and
 * recent activity. The content here is static but can be replaced with
 * dynamic data pulled from an API or database when integrating with a
 * backend.
 */
export default function Dashboard() {
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Quick start checklist */}
        <section className="p-6 bg-gray-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Ready to get started?</h2>
          <p className="text-sm text-gray-400 mb-4">
            You are ready to start building your campaigns, automations, sites and explore the app!
          </p>
          <ul className="space-y-3">
            <li className="flex items-center text-sm">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              <span className="flex-1">Email verification</span>
              <span className="text-gray-500">Done</span>
            </li>
            <li className="flex items-center text-sm">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              <span className="flex-1">Complete profile</span>
              <span className="text-gray-500">Done</span>
            </li>
            <li className="flex items-center text-sm">
              <CheckCircle className="w-4 h-4 text-brand mr-2" />
              <span className="flex-1">Confirm account</span>
              <span className="text-gray-500">Complete</span>
            </li>
          </ul>
        </section>
        {/* Performance overview */}
        <section className="p-6 bg-gray-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Performance overview</h2>
          {/* Statistics grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Total active subscribers', value: '1' },
              { label: 'New subscribers today', value: '0' },
              { label: 'New subscribers this month', value: '0' }
            ].map(({ label, value }) => (
              <div key={label} className="p-4 bg-gray-700 rounded-md">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className="text-lg font-medium">{value}</p>
              </div>
            ))}
          </div>
          {/* Simple bar graph placeholder */}
          <div className="h-40 mb-6 flex items-end space-x-2">
            {/* Bars represent subscriber growth; heights are arbitrary */}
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
          <p className="text-xs text-gray-500">List growth (last 6 months)</p>
        </section>
      </div>
      {/* Additional summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        <div className="p-6 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Campaigns</h3>
          <p className="text-sm text-gray-400 mb-4">Emails sent (last 30 days)</p>
          <p className="text-3xl font-semibold">0</p>
        </div>
        <div className="p-6 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Automations</h3>
          <p className="text-sm text-gray-400 mb-4">Active workflows</p>
          <p className="text-3xl font-semibold">0</p>
        </div>
        <div className="p-6 bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Forms</h3>
          <p className="text-sm text-gray-400 mb-4">Active forms</p>
          <p className="text-3xl font-semibold">0</p>
        </div>
      </div>
    </Layout>
  );
}