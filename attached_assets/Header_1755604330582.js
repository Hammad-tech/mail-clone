import { Bell, HelpCircle, Grid, User } from 'lucide-react';
import Image from 'next/image';

/**
 * Top navigation bar displayed above the main content area. It contains a
 * placeholder for a logo (represented by text), a help icon, notifications,
 * quick actions and a user dropdown with basic account information.
 */
export default function Header() {
  return (
    <header className="flex items-center justify-between h-16 px-6 bg-gray-950 border-b border-gray-800">
      <div className="flex items-center space-x-3">
        {/* Placeholder for responsive breadcrumb or page title could go here */}
      </div>
      <div className="flex items-center space-x-4">
        {/* Help button */}
        <button
          className="p-2 rounded-md text-gray-400 hover:text-gray-200 hover:bg-gray-800"
          aria-label="Help"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
        {/* Notifications */}
        <button
          className="relative p-2 rounded-md text-gray-400 hover:text-gray-200 hover:bg-gray-800"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          {/* Red dot indicator for new notifications */}
          <span className="absolute top-1 right-1 block w-1.5 h-1.5 bg-red-500 rounded-full"></span>
        </button>
        {/* Quick actions grid icon */}
        <button
          className="p-2 rounded-md text-gray-400 hover:text-gray-200 hover:bg-gray-800"
          aria-label="Actions"
        >
          <Grid className="w-5 h-5" />
        </button>
        {/* User info */}
        <div className="flex items-center space-x-2">
          {/* Avatar placeholder (using User icon) */}
          <div className="flex items-center justify-center w-8 h-8 bg-gray-800 rounded-md">
            <User className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-sm leading-tight">
            <p className="text-gray-200">Hammad</p>
            <p className="text-gray-500 text-xs">Free plan</p>
          </div>
        </div>
      </div>
    </header>
  );
}