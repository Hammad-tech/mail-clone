import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { MobileMenu } from "./mobile-menu";
import type { HeaderConfig } from "@shared/types";

interface HeaderProps {
  className?: string;
  title?: string;
  showTitle?: boolean;
}

export function Header({ className = "", title = '', showTitle = true }: HeaderProps) {
  // Fetch header configuration from admin API
  const { data: headerConfig, isLoading } = useQuery<HeaderConfig>({
    queryKey: ["/api/admin/header-config"],
  });

  // Fallback config while loading or if API fails
  const fallbackConfig = {
    company: {
      logo: "ML",
      logoColor: "bg-orange-500",
      name: "Great Daily Blog",
      plan: "Free plan"
    },
    user: {
      name: "Omar Altiq",
      email: "pimepatricads@gmail.com"
    },
    notifications: {
      hasNotifications: true,
      notificationCount: 1
    }
  };

  const config = headerConfig || fallbackConfig;

  if (isLoading) {
    return (
      <div className={`bg-white border-b border-gray-200 px-8 py-3 ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {showTitle && title ? (
              <h1 className="text-lg font-semibold">{title}</h1>
            ) : (
              <Link href="/" className="text-lg font-semibold">
                {title || <div className="w-24 h-6 bg-gray-300 rounded animate-pulse"></div>}
              </Link>
            )}
            <div className="space-y-1">
              <div className="w-24 h-4 bg-gray-300 rounded animate-pulse"></div>
              <div className="w-16 h-3 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gray-300 rounded animate-pulse"></div>
            <div className="w-12 h-6 bg-gray-300 rounded animate-pulse"></div>
            <div className="w-6 h-6 bg-gray-300 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-3 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 sm:space-x-4">
          <MobileMenu />
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className={`w-6 h-6 ${config.company.logoColor} rounded flex items-center justify-center text-white text-sm font-bold`}>
              {config.company.logo}
            </div>
            <div>
              <div className="font-medium text-gray-900">{config.company.name}</div>
              <div className="text-xs text-gray-500">{config.company.plan}</div>
            </div>
            <Button variant="ghost" size="sm" className="p-1">
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </Button>
          </div>
          <Link href="/upgrade">
            <Button variant="outline" size="sm" className="px-4 py-2">
              Upgrade
            </Button>
          </Link>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Apps grid icon */}
          <Button variant="ghost" size="sm" className="p-1.5">
            <div className="grid grid-cols-3 gap-0.5">
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
              <div className="w-1 h-1 bg-gray-600 rounded-sm"></div>
            </div>
          </Button>
          
          {/* Help button */}
          <Button variant="ghost" size="sm" className="text-sm text-gray-600 px-2 flex items-center">
            <div className="w-4 h-4 bg-gray-600 rounded-full mr-1.5 flex items-center justify-center">
              <span className="text-white text-xs font-bold">?</span>
            </div>
            Help
          </Button>
          
          {/* Notification button */}
          <Button variant="ghost" size="sm" className="relative p-1.5">
            <div className="w-4 h-4 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">🔔</span>
            </div>
            {config.notifications.hasNotifications && (
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></div>
            )}
          </Button>
          
          {/* User info */}
          <div className="text-sm text-gray-600 font-medium">
            {config.user.name}
          </div>
          <div className="text-xs text-gray-500">
            {config.user.email}
          </div>
        </div>
      </div>
    </div>
  );
}