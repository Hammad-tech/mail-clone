import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { EnvSplit } from "@shared/campaign-report-types";

const COLORS = ["#065f46", "#10b981", "#a7f3d0"];

export default function ReadingEnvironment({ env }: { env: EnvSplit }) {
  const data = [
    { name: "Desktop", value: env.desktop },
    { name: "Mobile", value: env.mobile },
    { name: "Webmail", value: env.webmail },
  ];
  return (
    <div className="h-64">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" outerRadius={92} label>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 space-y-1 text-sm">
        {data.map((d,i)=>(
          <div key={i} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-sm" style={{background: COLORS[i]}} />
            <span className="text-slate-600">{d.name}</span>
            <span className="ml-auto font-medium">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}