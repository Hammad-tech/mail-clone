import { ReactNode } from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  iconBgColor: string;
  bottomText?: string;
  bottomValue?: string | number;
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
  iconBgColor,
  bottomText,
  bottomValue
}: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`w-12 h-12 ${iconBgColor} rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      {bottomText && (
        <div className="flex items-center space-x-1 text-sm">
          <span className="text-gray-600">{bottomText}</span>
          {bottomValue !== undefined && (
            <span className="font-semibold text-gray-900">{bottomValue}</span>
          )}
        </div>
      )}
    </div>
  );
}
