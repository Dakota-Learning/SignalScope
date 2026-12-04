
"use client"






import { ResponsiveContainer, ComposedChart, CartesianGrid, XAxis, YAxis, Line, Area, Tooltip } from "recharts";




interface HealthTrendPoint {
  date: string;
  score: number;
}

const healthTrend: HealthTrendPoint[] = [
  { date: "Oct 14", score: 72 },
  { date: "Oct 17", score: 78 },
  { date: "Oct 20", score: 83 },
  { date: "Oct 23", score: 80 },
  { date: "Oct 26", score: 84 },
  { date: "Oct 29", score: 83 },
];



export default function HealthTrend() {
  return (
    <div className="bg-surface w-full p-5 border border-border rounded-2xl flex flex-col">
        <h2 className="text-xl font-semibold text-text-primary">Health Trend</h2>
        <h3 className="text-sm text-text-secondary">Last 30 Days</h3>
        <section className="h-50 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
                <div className="absolute top-2 right-2 z-10 bg-background border border-primary rounded-md px-2 py-1">
                    <span className="text-text-secondary text-[10px] font-semibold uppercase tracking-wider pr-2">
    Current
  </span>
  <span className="text-primary text-xs font-bold">83%</span>
</div>
                <ComposedChart data={healthTrend}>
                    <defs>
                        <linearGradient id="healthGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <CartesianGrid
                        horizontal={true}
                        vertical={false}
                        stroke="#26364F"
                        strokeOpacity={0.5}
                    />
                    <Area
                        type="monotone"
                        dataKey="score"
                        stroke="none"
                        fill="url(#healthGradient)"
                        baseValue={60}
                    />
                    <XAxis 
                        dataKey="date" 
                        axisLine={{ stroke: "#26364F", strokeOpacity: 1 }} 
                        tickLine={false} 
                        tick={{ fill: "#94A3B8", fontSize: 11 }}
                    />
                    <YAxis 
                        dataKey="score" 
                        domain={[60, 100]} 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: "#94A3B8", fontSize: 11 }}
                    />
                    <Tooltip
                        content={({ active, payload }) => {
                            if (!active || !payload?.length) return null;

                            const score = payload[0].value;

                            return (
                            <div className="bg-surface border border-border rounded-lg px-3 py-2">
                                <p className="text-primary text-sm font-semibold">
                                {score}%
                                </p>
                            </div>
                            );
                        }}
                    />
                    <Line   
                        type="monotone"
                        dataKey="score"
                        stroke="#22D3EE"
                        strokeWidth={2}
                        dot={{ r: 4, fill: "#22D3EE", strokeWidth: 0 }}
                        activeDot={{ r: 6 }}
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </section>
    </div>
  );
}