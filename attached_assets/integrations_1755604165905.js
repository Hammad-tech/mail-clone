import Layout from '../components/Layout';

/**
 * Integrations page.
 *
 * Lists available API endpoints and featured third‑party integrations with a
 * short description and an action button. At the bottom of the page there
 * are additional options to browse all integrations or request a new one.
 */
export default function Integrations() {
  // Define integration groups and entries for easier iteration.
  const apiIntegrations = [
    {
      name: 'API',
      description: 'Our API makes it easy for developers to integrate with other apps.'
    },
    {
      name: 'E‑commerce API',
      description: 'Connect your shop and sync customers seamlessly.'
    },
    {
      name: 'Webhooks',
      description: 'Manage webhook integrations to increase automation and stay in sync.'
    }
  ];
  const featuredIntegrations = [
    {
      name: 'WooCommerce',
      description:
        'Connect your WooCommerce store with Mailer Clone and add your customers to your subscriber list.'
    },
    {
      name: 'BigCommerce',
      description:
        'Connect your BigCommerce store with Mailer Clone and add your customers to your subscriber list.'
    },
    {
      name: 'Squarespace',
      description:
        'Connect your Squarespace website with Mailer Clone and sync your subscribers.'
    },
    {
      name: 'Figma',
      description:
        'Create beautiful graphics in Figma and send them straight to your file manager.'
    },
    {
      name: 'Adobe Express',
      description: 'Sync designs between Mailer Clone and Adobe Express in just a few clicks.'
    },
    {
      name: 'Wix',
      description:
        'Seamlessly connect Wix with Mailer Clone for automated emails, cart recovery and data driven insights.'
    },
    {
      name: 'Zapier',
      description:
        'Integrate with all the tools, applications and services you need to manage your business.'
    },
    {
      name: 'Canva',
      description: 'Create, import, impress: Email design simplified.'
    },
    {
      name: 'Shopify',
      description:
        'Connect your Shopify store with Mailer Clone and add your customers to your subscriber list.'
    },
    {
      name: 'Facebook Audiences',
      description:
        'Sync your segments with Facebook Audience and include subscribers in campaign targeting.'
    },
    {
      name: 'WordPress',
      description:
        'Use our WordPress integration to collect subscribers from your WordPress blog.'
    },
    {
      name: 'MailerCheck',
      description: 'Take control of your email list with MailerCheck.'
    },
    {
      name: 'Stripe',
      description:
        'Connect your Stripe account to start selling digital products and subscriptions directly from your landing pages.'
    }
  ];
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Integrations</h1>
      {/* API integrations section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Mailer&nbsp;Clone API</h2>
        <div className="space-y-4">
          {apiIntegrations.map((int) => (
            <div
              key={int.name}
              className="flex items-start justify-between bg-gray-800 rounded-lg p-4 border border-gray-700"
            >
              <div className="flex-1 pr-4">
                <h3 className="text-lg font-medium mb-1">{int.name}</h3>
                <p className="text-sm text-gray-400">{int.description}</p>
              </div>
              <button className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Use</button>
            </div>
          ))}
        </div>
      </div>
      {/* Featured integrations section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Featured integrations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredIntegrations.map((int) => (
            <div
              key={int.name}
              className="flex items-start justify-between bg-gray-800 rounded-lg p-4 border border-gray-700"
            >
              <div className="flex-1 pr-4">
                <h3 className="text-lg font-medium mb-1">{int.name}</h3>
                <p className="text-sm text-gray-400">{int.description}</p>
              </div>
              <button className="px-4 py-2 bg-gray-700 text-gray-200 text-sm font-medium rounded-md hover:bg-gray-600">
                Use
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* Other options section */}
      <div className="space-y-4">
        <div className="flex items-start justify-between bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex-1 pr-4">
            <h3 className="text-lg font-medium mb-1">Connect to 140+ tools</h3>
            <p className="text-sm text-gray-400">
              Can’t see the integration you’re looking for? Click the button to browse our entire library.
            </p>
          </div>
          <button className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">
            See all integrations
          </button>
        </div>
        <div className="flex items-start justify-between bg-gray-800 rounded-lg p-4 border border-gray-700">
          <div className="flex-1 pr-4">
            <h3 className="text-lg font-medium mb-1">Request integration</h3>
            <p className="text-sm text-gray-400">
              If you can’t find the integration you need, let us know! Fill out the form to make a request.
            </p>
          </div>
          <button className="px-4 py-2 bg-gray-700 text-gray-200 text-sm font-medium rounded-md hover:bg-gray-600">
            Request integration
          </button>
        </div>
      </div>
    </Layout>
  );
}