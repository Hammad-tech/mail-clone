import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { useQuery } from "@tanstack/react-query";
import type { SubscriberGrowth } from "@shared/schema";

export function SubscribersChart() {
  const { data: growthData = [], isLoading } = useQuery<SubscriberGrowth[]>({
    queryKey: ["/api/dashboard/subscriber-growth"]
  });

  if (isLoading) {
    return (
      <div className="h-[200px] bg-gray-50 rounded-lg flex items-center justify-center">
        <div className="text-gray-400">Loading chart...</div>
      </div>
    );
  }

  if (growthData.length === 0) {
    return (
      <div className="h-[200px] bg-gray-50 rounded-lg flex items-center justify-center">
        <div className="text-gray-400">No growth data available</div>
      </div>
    );
  }

  const chartData = growthData
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(item => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      count: item.count
    }));

  return (
    <div className="h-[200px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(142.1, 76.2%, 36.3%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(142.1, 76.2%, 36.3%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="date" 
            axisLine={false}
            tickLine={false}
            className="text-xs text-gray-500"
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            className="text-xs text-gray-500"
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px'
            }}
          />
          <Area 
            type="monotone" 
            dataKey="count" 
            stroke="hsl(142.1, 76.2%, 36.3%)" 
            fillOpacity={1} 
            fill="url(#colorGrowth)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
