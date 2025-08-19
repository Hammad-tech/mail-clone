import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Sidebar() {
  const router = useRouter();

  return (
    <aside className="flex h-screen w-64 flex-col bg-gray-900 text-white">
      {/* Logo Section */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
            <path d="M16 0C7.163 0 0 7.163 0 16s7.163 16 16 16 16-7.163 16-16S24.837 0 16 0z" fill="#09c269"/>
            <path d="M23.273 11.636L16 18.909l-7.273-7.273 1.818-1.818L16 15.273l5.455-5.455 1.818 1.818z" fill="#fff"/>
          </svg>
          <span className="text-xl font-bold text-white">MailerLite</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        <Link href="/" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname === '/' 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
          Dashboard
        </Link>

        <Link href="/campaigns" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname.startsWith('/campaigns') 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m4 4 16 0 0 16-16 0z"/>
            <path d="m22 6-10 7L2 6"/>
          </svg>
          Campaigns
        </Link>

        <Link href="/subscribers" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname.startsWith('/subscribers') 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          Subscribers
        </Link>

        <Link href="/forms" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname === '/forms' 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12,2 2,7 12,12 22,7 12,2"/>
            <polyline points="2,17 12,22 22,17"/>
            <polyline points="2,12 12,17 22,12"/>
          </svg>
          Forms
        </Link>

        <Link href="/sites" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname === '/sites' 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          Sites
        </Link>

        <Link href="/automation" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname === '/automation' 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="23,4 23,10 17,10"/>
            <polyline points="1,20 1,14 7,14"/>
            <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/>
          </svg>
          Automation
        </Link>

        <Link href="/products" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname === '/products' 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="m16 10a4 4 0 0 1-8 0"/>
          </svg>
          Products
        </Link>

        <Link href="/file-manager" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname === '/file-manager' 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21,15 16,10 5,21"/>
          </svg>
          File manager
        </Link>

        <Link href="/integrations" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
          router.pathname === '/integrations' 
            ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
            : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
        }`}>
          <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 12 2 2 4-4"/>
            <path d="M21 12c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/>
            <path d="M3 12c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/>
            <path d="m8.5 17.5-5-5a7 7 0 1 1 0-9.9m2.1 2.1 5 5a7 7 0 1 1 0 9.9"/>
          </svg>
          Integrations
        </Link>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <Link href="/account-settings" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            router.pathname === '/account-settings' 
              ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
              : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
          }`}>
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="m12 1 3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>
            </svg>
            Account settings
          </Link>

          <Link href="/my-templates" className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            router.pathname === '/my-templates' 
              ? 'bg-green-50 text-green-700 border-l-4 border-green-500 dark:bg-green-900/20 dark:text-green-400' 
              : 'text-white hover:bg-gray-50 dark:text-white dark:hover:bg-gray-700'
          }`}>
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10,9 9,9 8,9"/>
            </svg>
            My templates
          </Link>

        </div>
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mb-3">
          <div className="flex items-center mb-2">
            <svg className="w-4 h-4 mr-2 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span className="text-xs font-medium text-white dark:text-white">Partner Offers</span>
          </div>
          <p className="text-xs text-white dark:text-white">Discover tools to grow your business</p>
        </div>

        <div className="text-xs text-white dark:text-white">
          <a href="#" className="text-white hover:text-green-600 dark:hover:text-green-400">Refer a friend</a>
          <span className="mx-2">•</span>
          <a href="#" className="text-white hover:text-green-600 dark:hover:text-green-400">Help</a>
        </div>
      </div>
    </aside>
  );
}