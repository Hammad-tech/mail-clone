import Sidebar from './Sidebar';
import Header from './Header';

/**
 * Layout component that provides a consistent layout with a sidebar and
 * top navigation header. All pages should wrap their content with this
 * component to ensure a uniform look and feel throughout the app.
 *
 * @param {React.ReactNode} children The page content to display.
 */
export default function Layout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-y-auto">
        <Header />
        {/* Use a dark background for the main content area to match the
           MailerLite dashboard. */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-900">
          {children}
        </main>
      </div>
    </div>
  );
}