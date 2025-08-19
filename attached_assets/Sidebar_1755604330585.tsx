import React, { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

function NavItem({
  href,
  testId,
  label,
  iconLg,
  iconSm,
  isActive,
}: {
  href: string;
  testId: string;
  label: string;
  iconLg: ReactNode;
  iconSm: ReactNode;
  isActive: boolean;
}) {
  const baseClasses = "-ml-3 pl-3 py-3 flex flex-col lg:flex-row items-center lg:space-x-3 space-y-1.5 lg:space-y-0 cursor-pointer font-medium text-3xs sm:text-xxs md:text-xs lg:text-sm text-black dark:text-white text-opacity-75 dark:text-opacity-75 hover:text-opacity-100 dark:hover:text-opacity-100 lg:hover:border-r-2 hover:border-gray-200 hover:border-opacity-75 dark:hover:border-gray-600 focus-visible:border-gray-2000 lg:focus-visible:border-r-2";
  const activeClasses = "lg:dark:text-white lg:border-r-2 border-green-500 text-opacity-100 text-green-500 lg:text-black";
  
  return (
    <Link
      href={href}
      data-test-id={testId}
      aria-current={isActive ? "page" : undefined}
      className={`${baseClasses} ${isActive ? activeClasses : ''}`}
    >
      <div className="hidden lg:block">{iconLg}</div>
      <div className="lg:hidden">{iconSm}</div>
      <div className="flex items-center space-x-2">
        <span>{label}</span>
      </div>
    </Link>
  );
}

export default function Sidebar() {
  const router = useRouter();
  const isActive = (path: string) => router.pathname?.startsWith(path);

  return (
    <div
      data-test-id="sidebar-navigation"
      className="h-full hidden lg:flex flex-col overflow-auto xl:p-10 lg:p-8 pt-0.5 pb-4 lg:pb-0 xl:pb-0 px-1 md:px-8"
    >
      {/* Logo */}
      <div className="mb-8 xl:mb-12 hidden lg:block">
        <a href="/" className="focus:outline-none focus:shadow-none block -m-3 p-3">
          <svg className="h-8 dark:hidden" viewBox="0 0 437.4 110.3" xmlns="http://www.w3.org/2000/svg" id="mailerlite-light">
            <path d="m57.2 58.5c-7.3 0-13.1 2.9-17.2 8.6-2.8-5.4-8.4-8.7-14.5-8.6-5.8-.2-11.3 2.3-15 6.8v-1c0-2.9-2.4-5.3-5.3-5.3s-5.2 2.4-5.2 5.3v40.3c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-27.9c2.4-3.9 6-8.3 12.5-8.3 6.2 0 8.6 3 8.6 10.8v25.4c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-27.9c2.4-3.9 6-8.3 12.5-8.3 6.2 0 8.6 3 8.6 10.8v25.4c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-27.1c.2-9.2-5-19-16.5-19z" fill="#333"/>
            <path d="m107.6 58.5c-5.7 0-11.4 1.2-16.6 3.5-1.9.7-3.1 2.5-3.1 4.5 0 2.5 1.9 4.5 4.4 4.6h.1c.5 0 1-.1 1.5-.2 3.9-1.4 8-2.2 12.2-2.2 8.1 0 11.5 3 11.6 10.4h-10.4c-14.1-.1-22.6 5.9-22.6 16.1 0 9.9 8.2 15.1 16.3 15.1 6.1.2 12-1.9 16.7-5.8v.1c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-26.6c0-9.7-6.4-19.5-20.6-19.5zm-3.4 42.3c-5.9 0-9-2.2-9-6.5 0-1.6 0-6.4 13.2-6.4h9.3v6.5c-2.8 3-7.9 6.4-13.5 6.4z" fill="#333"/>
            <g fill="#21c16c">
              <path d="m422.4 0h-106.4c-8.3 0-15 6.7-15 15v95.3l20.7-20.5h100.8c8.3 0 15-6.7 15-15v-59.8c-.1-8.2-6.8-14.9-15.1-15z"/>
              <path d="m346.9 38.2h-5.8c-2.9 0-5.3 2.4-5.3 5.3v61c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-61c0-2.9-2.4-5.3-5.4-5.3z" fill="white"/>
            </g>
          </svg>
          <svg className="h-8 hidden dark:block" viewBox="0 0 437.4 110.3" xmlns="http://www.w3.org/2000/svg" id="mailerlite-dark">
            <path d="m57.2 58.5c-7.3 0-13.1 2.9-17.2 8.6-2.8-5.4-8.4-8.7-14.5-8.6-5.8-.2-11.3 2.3-15 6.8v-1c0-2.9-2.4-5.3-5.3-5.3s-5.2 2.4-5.2 5.3v40.3c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-27.9c2.4-3.9 6-8.3 12.5-8.3 6.2 0 8.6 3 8.6 10.8v25.4c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-27.9c2.4-3.9 6-8.3 12.5-8.3 6.2 0 8.6 3 8.6 10.8v25.4c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-27.1c.2-9.2-5-19-16.5-19z" fill="white"/>
            <path d="m107.6 58.5c-5.7 0-11.4 1.2-16.6 3.5-1.9.7-3.1 2.5-3.1 4.5 0 2.5 1.9 4.5 4.4 4.6h.1c.5 0 1-.1 1.5-.2 3.9-1.4 8-2.2 12.2-2.2 8.1 0 11.5 3 11.6 10.4h-10.4c-14.1-.1-22.6 5.9-22.6 16.1 0 9.9 8.2 15.1 16.3 15.1 6.1.2 12-1.9 16.7-5.8v.1c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-26.6c0-9.7-6.4-19.5-20.6-19.5zm-3.4 42.3c-5.9 0-9-2.2-9-6.5 0-1.6 0-6.4 13.2-6.4h9.3v6.5c-2.8 3-7.9 6.4-13.5 6.4z" fill="white"/>
            <g fill="#21c16c">
              <path d="m422.4 0h-106.4c-8.3 0-15 6.7-15 15v95.3l20.7-20.5h100.8c8.3 0 15-6.7 15-15v-59.8c-.1-8.2-6.8-14.9-15.1-15z"/>
              <path d="m346.9 38.2h-5.8c-2.9 0-5.3 2.4-5.3 5.3v61c.1 2.9 2.6 5.2 5.5 5 2.7-.1 4.9-2.3 5-5v-61c0-2.9-2.4-5.3-5.4-5.3z" fill="white"/>
            </g>
          </svg>
        </a>
      </div>

      {/* Main nav */}
      <ul className="space-y-2.5 xl:space-y-3 -mx-8 xl:-mx-10 pl-8 xl:pl-10">
        <NavItem
          href="/"
          testId="dashboard-link"
          label="Dashboard"
          isActive={isActive('/')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>}
        />
        <NavItem
          href="/campaigns"
          testId="campaigns-link"
          label="Campaigns"
          isActive={isActive('/campaigns')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><path d="m4 4 16 0 0 16-16 0z"/><path d="m22 6-10 7L2 6"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><path d="m4 4 16 0 0 16-16 0z"/><path d="m22 6-10 7L2 6"/></svg>}
        />
        <NavItem
          href="/subscribers"
          testId="subscribers-link"
          label="Subscribers"
          isActive={isActive('/subscribers')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
        />
        <NavItem
          href="/forms"
          testId="forms-link"
          label="Forms"
          isActive={isActive('/forms')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><polygon points="12,2 2,7 12,12 22,7 12,2"/><polyline points="2,17 12,22 22,17"/><polyline points="2,12 12,17 22,12"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><polygon points="12,2 2,7 12,12 22,7 12,2"/><polyline points="2,17 12,22 22,17"/><polyline points="2,12 12,17 22,12"/></svg>}
        />
        <NavItem
          href="/sites"
          testId="sites-link"
          label="Sites"
          isActive={isActive('/sites')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>}
        />
        <NavItem
          href="/automation"
          testId="automations-link"
          label="Automation"
          isActive={isActive('/automation')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><polyline points="23,4 23,10 17,10"/><polyline points="1,20 1,14 7,14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><polyline points="23,4 23,10 17,10"/><polyline points="1,20 1,14 7,14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>}
        />
        <NavItem
          href="/products"
          testId="products-link"
          label="Products"
          isActive={isActive('/products')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="m16 10a4 4 0 0 1-8 0"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="m16 10a4 4 0 0 1-8 0"/></svg>}
        />
      </ul>

      {/* Secondary nav */}
      <ul className="space-y-2.5 xl:space-y-3 -mx-8 xl:-mx-10 pl-8 xl:pl-10 xl:mt-12 xl:mb-12 mt-8 mb-8">
        <NavItem
          href="/account-settings"
          testId="settings-link"
          label="Account settings"
          isActive={isActive('/account-settings')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="m12 1 3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="m12 1 3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/></svg>}
        />
        <NavItem
          href="/integrations"
          testId="integrations-link"
          label="Integrations"
          isActive={isActive('/integrations')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><path d="m9 12 2 2 4-4"/><path d="M21 12c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><path d="m9 12 2 2 4-4"/><path d="M21 12c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/></svg>}
        />
        <NavItem
          href="/file-manager"
          testId="file-manager-link"
          label="File manager"
          isActive={isActive('/file-manager')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg>}
        />
        <NavItem
          href="/my-templates"
          testId="templates-link"
          label="My templates"
          isActive={isActive('/my-templates')}
          iconLg={<svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>}
          iconSm={<svg width="16" height="16" className="fill-current" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>}
        />
      </ul>

      {/* Footer */}
      <div className="mt-auto mb-6 flex flex-col">
        <ul className="space-y-2.5 xl:space-y-3 -mx-8 xl:-mx-10 pl-8 xl:pl-10 mb-3">
          <li>
            <a href="#" className="group -ml-3.5 mr-6 px-3 py-3 bg-gray-100 rounded flex flex-row items-center justify-between space-x-3 space-y-0 cursor-pointer font-medium text-sm">
              <div className="flex items-center gap-3">
                <svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                <span className="w-[145px] truncate">Transactional emails</span>
              </div>
              <div className="transform -translate-x-1 group-hover:translate-x-0 transition duration-200 ease-in-out">
                <svg width="14" height="14" className="fill-current" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
              </div>
            </a>
          </li>
        </ul>

        <ul className="flex items-center justify-between">
          <div className="relative">
            <li className="py-3 text-xs text-black dark:text-white text-opacity-75 hover:text-opacity-100 cursor-pointer flex items-center space-x-3 mt-auto">
              <a className="w-[83px] truncate" href="#" data-test-id="partner-offers-link">Partner offers</a>
            </li>
          </div>
          <div className="h-1 w-1 bg-gray-300 dark:bg-gray-500 rounded-full inline-block mx-1.5 align-middle"></div>
          <div className="relative">
            <li className="py-3 text-xs text-black dark:text-white text-opacity-75 hover:text-opacity-100 cursor-pointer flex items-center space-x-3 mt-auto">
              <a className="w-[82px] truncate" href="#" data-test-id="referral-link">Refer a friend</a>
            </li>
          </div>
        </ul>
      </div>
    </div>
  );
}
