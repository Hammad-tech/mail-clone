import Layout from '../components/Layout';

/**
 * Products page.
 *
 * Displays a selection of product types that users can enable or learn
 * about. Each card contains a placeholder graphic, a title, a short
 * description and a call to action. Some products may be marked as
 * “coming soon”.
 */
export default function Products() {
  // Define product cards data. In a real application this could be
  // fetched from an API. Here we provide static definitions for
  // illustrative purposes.
  const products = [
    {
      name: 'Digital product',
      description:
        'Monetize your knowledge and creativity by selling downloadable products like e‑books, templates or other digital resources.',
      status: 'available'
    },
    {
      name: 'Subscription',
      description:
        'Earn consistent revenue by offering paid newsletters or other services.',
      status: 'available'
    },
    {
      name: 'Donation',
      description:
        'Receive support from your audience through donations or tips, empowering you to keep creating and making an impact.',
      status: 'coming'
    },
    {
      name: 'Appointment',
      description:
        'Bookable one‑on‑one or group services tied to a specific date and time.',
      status: 'coming'
    },
    {
      name: 'Memberships',
      description:
        'Build free or paid membership tiers, providing exclusive content via blogs, newsletters and other perks.',
      status: 'coming'
    }
  ];
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.name}
            className="flex flex-col bg-gray-800 rounded-lg overflow-hidden border border-gray-700"
          >
            {/* Top area with placeholder graphic */}
            <div className="relative h-32 bg-gray-700 flex items-center justify-center">
              {/* If it were a price, show numbers; otherwise show an icon */}
              {product.name === 'Memberships' ? (
                <div className="flex items-end space-x-2 text-gray-200 font-bold text-4xl">
                  <span>$50</span>
                  <span className="text-3xl text-gray-400">$30</span>
                  <span className="text-2xl text-gray-500">$10</span>
                </div>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 text-gray-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V8a2 2 0 00-.586-1.414l-4-4A2 2 0 0011 2H5zm5 0v3a1 1 0 001 1h3v8a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1h5z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
            {/* Bottom area with details */}
            <div className="flex-1 p-4 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-200">{product.name}</h3>
                <p className="text-sm text-gray-400 mb-4">
                  {product.description}
                </p>
              </div>
              <div className="mt-auto">
                {product.status === 'available' ? (
                  <button className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">
                    Learn more
                  </button>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Coming soon</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-gray-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 01-1.414 1.414L12 6.414V16a1 1 0 11-2 0V6.414L5.707 9.707a1 1 0 01-1.414-1.414l5-5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}