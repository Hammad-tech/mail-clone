import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#065f46", "#10b981", "#a7f3d0"];

interface ReadingEnvironmentProps {
  desktopPercentage?: number;
  mobilePercentage?: number;
  webmailPercentage?: number;
}

export default function ReadingEnvironment({ 
  desktopPercentage = 33,
  mobilePercentage = 34,
  webmailPercentage = 33
}: ReadingEnvironmentProps) {
  const data = [
    { name: "Desktop", value: desktopPercentage },
    { name: "Mobile", value: mobilePercentage },
    { name: "Webmail", value: webmailPercentage },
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