import Layout from '../components/Layout';

export default function AccountSettings() {
  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-6">Account settings</h1>
      <div className="space-y-6">
        <section className="p-6 bg-gray-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Profile information</h2>
          <p className="text-sm text-gray-400 mb-4">Update your name, email address and other personal details.</p>
          <form className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="name">Name</label>
              <input id="name" type="text" defaultValue="Hammad" className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
              <input id="email" type="email" defaultValue="hammad@example.com" className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand" />
            </div>
            <button type="button" className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Save changes</button>
          </form>
        </section>
        <section className="p-6 bg-gray-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Password</h2>
          <p className="text-sm text-gray-400 mb-4">Change your account password.</p>
          <form className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="current-password">Current password</label>
              <input id="current-password" type="password" className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="new-password">New password</label>
              <input id="new-password" type="password" className="w-full bg-gray-800 border border-gray-700 text-gray-200 text-sm py-2 px-3 rounded-md focus:outline-none focus:ring-2 focus:ring-brand" />
            </div>
            <button type="button" className="px-4 py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark">Update password</button>
          </form>
        </section>
      </div>
    </Layout>
  );
}