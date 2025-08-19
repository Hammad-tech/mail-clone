import '../styles/globals.css';
import Head from 'next/head';
import { CampaignProvider } from '../context/CampaignContext';
import { useEffect } from 'react';

/**
 * The custom App component for Next.js.
 *
 * This file wraps each page with global styles and sets a sensible
 * default title for the application. Individual pages can override the
 * `<Head>` element if they need specific metadata.
 */
export default function App({ Component, pageProps }) {
  useEffect(() => {
    // Add dark class to html element for Tailwind dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Dashboard</title>
      </Head>
      {/* Wrap the application in the CampaignProvider so pages can access
          shared campaign data and mutations. */}
      <CampaignProvider>
        <Component {...pageProps} />
      </CampaignProvider>
    </>
  );
}