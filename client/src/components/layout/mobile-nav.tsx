import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Mail,
  Users,
  FileText
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Campaigns", href: "/campaigns", icon: Mail },
  { name: "Subscribers", href: "/subscribers", icon: Users },
  { name: "Forms", href: "/forms", icon: FileText },
];

export function MobileNav() {
  const [location] = useLocation();

  return (
    <div className="lg:hidden flex justify-around py-2 bg-white border-t border-gray-200">
      {navItems.map((item) => {
        const isActive = location === item.href;
        const Icon = item.icon;
        
        return (
          <Link key={item.name} href={item.href}>
            <div className="flex flex-col items-center py-2 px-3">
              <Icon className={cn(
                "w-6 h-6",
                isActive ? "text-brand" : "text-gray-400"
              )} />
              <span className={cn(
                "text-xs mt-1 font-medium",
                isActive ? "text-brand" : "text-gray-400"
              )}>
                {item.name}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
