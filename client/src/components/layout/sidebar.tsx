import { BrandLogo } from "@/components/ui/brand-logo";
import { SidebarItem } from "@/components/ui/sidebar-item";
import {
  LayoutDashboard,
  Mail,
  Users,
  FileText,
  Globe,
  Zap,
  ShoppingBag,
  Settings,
  Link,
  Image,
  FolderOpen
} from "lucide-react";

export function Sidebar() {
  return (
    <div className="bg-white h-screen border-r border-gray-200 border-opacity-75 w-64 xl:w-72 overflow-y-auto flex-shrink-0">
      
      {/* Desktop Sidebar */}
      <div className="h-full flex flex-col xl:p-10 lg:p-8 pt-0.5 pb-4 lg:pb-0 xl:pb-0 px-1 md:px-8">
        
        {/* Brand Logo */}
        <div className="mb-8 xl:mb-12 hidden lg:block">
          <BrandLogo />
        </div>

        {/* Main Navigation */}
        <ul className="space-y-2.5 xl:space-y-3 -mx-8 xl:-mx-10 pl-8 xl:pl-10">
          <SidebarItem 
            title="Dashboard" 
            icon={<LayoutDashboard className="w-5 h-5" />}
            href="/dashboard"
          />
          <SidebarItem 
            title="Campaigns" 
            icon={<Mail className="w-5 h-5" />}
            href="/campaigns"
          />
          <SidebarItem 
            title="Subscribers" 
            icon={<Users className="w-5 h-5" />}
            href="/subscribers"
          />
          <SidebarItem 
            title="Forms" 
            icon={<FileText className="w-5 h-5" />}
            href="/forms"
          />
          <SidebarItem 
            title="Sites" 
            icon={<Globe className="w-5 h-5" />}
            href="/sites"
          />
          <SidebarItem 
            title="Automation" 
            icon={<Zap className="w-5 h-5" />}
            href="/automations"
          />
          <SidebarItem 
            title="Products" 
            icon={<ShoppingBag className="w-5 h-5" />}
            href="/products"
            badge="New"
          />
        </ul>

        {/* Secondary Navigation */}
        <ul className="space-y-2.5 xl:space-y-3 -mx-8 xl:-mx-10 pl-8 xl:pl-10 xl:mt-12 xl:mb-12 mt-8 mb-8">
          <SidebarItem 
            title="Account settings" 
            icon={<Settings className="w-5 h-5" />}
            href="/account-settings"
          />
          <SidebarItem 
            title="Integrations" 
            icon={<Link className="w-5 h-5" />}
            href="/integrations"
          />
          <SidebarItem 
            title="File manager" 
            icon={<Image className="w-5 h-5" />}
            href="/file-manager"
          />
          <SidebarItem 
            title="My templates" 
            icon={<FolderOpen className="w-5 h-5" />}
            href="/my-templates"
          />
          <SidebarItem 
            title="Admin Panel" 
            icon={<Settings className="w-5 h-5" />}
            href="/admin"
          />
        </ul>

        {/* Bottom Links */}
        <div className="mt-auto mb-6 flex flex-col">
          <ul className="flex items-center justify-between text-xs text-gray-600">
            <li className="py-3">
              <a href="#" className="hover:text-gray-900">Partner offers</a>
            </li>
            <li className="text-gray-400">•</li>
            <li className="py-3">
              <a href="#" className="hover:text-gray-900">Refer a friend</a>
            </li>
            <li className="text-gray-400">•</li>
            <li className="py-3">
              <a href="#" className="hover:text-gray-900">Help</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
