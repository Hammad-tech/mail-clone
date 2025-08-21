import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TimePoint } from "@shared/campaign-report-types";

export default function OpensClicksChart({ data }: { data: TimePoint[] }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="opens" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
            </linearGradient>
            <linearGradient id="clicks" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false}/>
          <XAxis dataKey="ts" tickFormatter={(v) => new Date(v).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} />
          <YAxis/>
          <Tooltip labelFormatter={(v) => new Date(v as string).toLocaleString()}/>
          <Area type="monotone" dataKey="opens" stroke="#3b82f6" fillOpacity={1} fill="url(#opens)"/>
          <Area type="monotone" dataKey="clicks" stroke="#10b981" fillOpacity={1} fill="url(#clicks)"/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}