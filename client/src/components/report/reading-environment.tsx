import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { EnvSplit } from "@shared/campaign-report-types";

const COLORS = ["#065f46", "#10b981", "#a7f3d0"];

export default function ReadingEnvironment({ env }: { env: EnvSplit }) {
  if (!env) {
    return <div className="flex items-center justify-center h-48 text-gray-500">No data available</div>;
  }
  
  const data = [
    { name: "Desktop", value: env.desktop || 0 },
    { name: "Mobile", value: env.mobile || 0 },
    { name: "Webmail", value: env.webmail || 0 },
  ];
  return (
    <div className="flex flex-col items-center h-full">
      <div className="h-48 w-48 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie 
              data={data} 
              dataKey="value" 
              cx="50%" 
              cy="50%" 
              outerRadius={80}
              stroke="white"
              strokeWidth={2}
            >
              {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-2 text-sm">
        {data.map((d,i)=>(
          <div key={i} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full" style={{background: COLORS[i]}} />
            <span className="text-slate-600">{d.name}</span>
            <span className="ml-auto font-medium">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}