import Layout from '../components/Layout';

/**
 * Plan and Billing page.
 *
 * Shows the current subscription plan details and usage for subscribers
 * and monthly emails. Tabs for billing information, payment methods and
 * invoices are present for completeness but only the Plan tab is
 * implemented for this clone.
 */
export default function PlanAndBilling() {
  // Example usage values for the progress bars
  const subscriberLimit = 1000;
  const subscribersUsed = 15524;
  const monthlyEmailLimit = 12000;
  const monthlyEmailsSent = 0;
  const subscriberPercent = Math.min((subscribersUsed / subscriberLimit) * 100, 100);
  const emailsPercent = Math.min((monthlyEmailsSent / monthlyEmailLimit) * 100, 100);

  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Plan and Billing</h1>
      <div className="flex space-x-6 mb-4 border-b border-gray-800">
        <button className="py-2 px-4 border-b-2 border-brand text-brand text-sm font-medium">Plan</button>
        <button className="py-2 px-4 text-gray-400 text-sm font-medium">Billing information</button>
        <button className="py-2 px-4 text-gray-400 text-sm font-medium">Payment methods</button>
        <button className="py-2 px-4 text-gray-400 text-sm font-medium">Invoices</button>
      </div>
      {/* Plan section */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-6 flex flex-col md:flex-row justify-between">
        <div className="flex-1 mb-6 md:mb-0">
          <h2 className="text-xl font-semibold text-gray-200 mb-2">Plan</h2>
          <p className="text-2xl font-bold text-gray-200 mb-2">Free</p>
          <p className="text-sm text-gray-400 mb-4">Up to 1,000 subscribers. 12,000 emails.</p>
          <button className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Upgrade</button>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-200 mb-2">Annual cost</h3>
          <p className="text-2xl font-bold text-gray-200 mb-4">$0</p>
        </div>
      </div>
      {/* Usage details */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-200 mb-4">Usage details</h2>
        <div className="mb-4">
          <div className="flex justify-between mb-1">
            <span className="text-sm text-gray-400">Subscribers used</span>
            <span className="text-sm text-gray-400">{subscribersUsed.toLocaleString()} ({((subscribersUsed / subscriberLimit) * 100).toFixed(0)}%)</span>
          </div>
          <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand"
              style={{ width: `${subscriberPercent}%` }}
            ></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-sm text-gray-400">Monthly emails</span>
            <span className="text-sm text-gray-400">{monthlyEmailsSent.toLocaleString()} ({((monthlyEmailsSent / monthlyEmailLimit) * 100).toFixed(0)}%)</span>
          </div>
          <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand"
              style={{ width: `${emailsPercent}%` }}
            ></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}