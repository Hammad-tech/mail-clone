import Layout from '../components/Layout';

export default function Automation() {
  const features = [
    'Automate welcome emails, anniversaries, birthdays and more',
    'Use link triggers to activate email workflows',
    'Tag subscribers to create new groups and segments',
    'Guide customers through every step of their journey',
    'Sell more products with abandoned cart emails'
  ];
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Automations</h1>
      <div className="flex flex-col lg:flex-row bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
        {/* Left: hero image placeholder */}
        <div className="hidden lg:block lg:w-1/2 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1526040652367-7f0fc3f03b27?auto=format&fit=crop&w=800&q=60)' }}></div>
        {/* Right: content */}
        <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-4">Create your first automation</h2>
          <p className="text-sm text-gray-400 mb-4">
            Set it up once, and let it do all the work! Build engagement with workflows that automatically send emails based on subscribers’ actions.
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 mb-6">
            {features.map((item) => (
              <li key={item}>{item}</li>
            ))}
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