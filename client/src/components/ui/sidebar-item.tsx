import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

interface SidebarItemProps {
  title: string;
  icon: React.ReactNode;
  href: string;
  isActive?: boolean;
  badge?: string;
  className?: string;
}

export function SidebarItem({ title, icon, href, isActive, badge, className }: SidebarItemProps) {
  const [location] = useLocation();
  const active = isActive || location === href;

  return (
    <li>
      <Link href={href}>
        <div className={cn(
          "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
          active
            ? "text-white bg-brand hover:bg-brand-dark"
            : "text-gray-700 hover:bg-gray-100",
          className
        )}>
          {icon}
          <span className="ml-3">{title}</span>
          {badge && (
            <span className="ml-2 px-2 py-1 text-xs font-medium text-white bg-brand rounded-full">
              {badge}
            </span>
          )}
        </div>
      </Link>
    </li>
  );
}
