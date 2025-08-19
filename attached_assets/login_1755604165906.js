import Head from 'next/head';

/**
 * Login page.
 *
 * Presents a sign‑in form alongside a large hero section. The form includes
 * fields for email and password, a remember me checkbox, a sign in
 * button and alternative sign in methods.
 */
export default function Login() {
  return (
    <>
      <Head>
        <title>Sign in</title>
      </Head>
      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Form column */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 py-12 lg:px-24 bg-gray-50 dark:bg-gray-900">
          <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-gray-100">
            Sign in to your Mailer&nbsp;Clone account
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
            Don’t have an account?{' '}
            <a href="#" className="text-brand hover:underline">
              Sign up
            </a>
          </p>
          <form className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <input type="checkbox" className="mr-2 form-checkbox rounded text-brand focus:ring-brand" />
                Remember me
              </label>
              <a href="#" className="text-sm text-brand hover:underline">
                Forgot your password?
              </a>
            </div>
            <button
              type="button"
              className="w-full py-2 bg-brand text-black text-sm font-medium rounded-md hover:bg-brand-dark"
            >
              Sign in
            </button>
          </form>
          <div className="my-6 flex items-center justify-center">
            <span className="h-px w-full bg-gray-300 dark:bg-gray-700"></span>
            <span className="px-3 text-xs text-gray-500 dark:text-gray-400">OR</span>
            <span className="h-px w-full bg-gray-300 dark:bg-gray-700"></span>
          </div>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="h-5 w-5 mr-2" />
              Sign in with Google
            </button>
            <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
              <img src="https://www.svgrepo.com/show/452073/apple.svg" alt="Apple" className="h-5 w-5 mr-2" />
              Sign in with Apple
            </button>
            <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
              <img src="https://www.svgrepo.com/show/448232/microsoft.svg" alt="Microsoft" className="h-5 w-5 mr-2" />
              Sign in with Microsoft
            </button>
          </div>
          <p className="mt-6 text-sm text-center text-gray-500 dark:text-gray-400">
            <a href="#" className="hover:underline">
              I can’t log in to my account
            </a>
          </p>
        </div>
        {/* Image column */}
        <div className="hidden lg:block w-full lg:w-1/2 relative">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1559127454-66bbf57a37a0?auto=format&fit=crop&w=1100&q=80)' }}></div>
          <div className="absolute inset-0 bg-black opacity-20"></div>
        </div>
      </div>
    </>
  );
}