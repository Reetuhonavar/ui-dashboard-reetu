import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", current: 12, previous: 8 },
  { month: "Feb", current: 10, previous: 15 },
  { month: "Mar", current: 14, previous: 12 },
  { month: "Apr", current: 18, previous: 10 },
  { month: "May", current: 22, previous: 16 },
  { month: "Jun", current: 20, previous: 23 },
];

function RevenueChart() {
  return (
    <div style={{ backgroundColor: "#F7F9FB", padding: "16px", borderRadius: "8px" }}>
      {/* Title + Legend row */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Revenue</h3>
        <div className="flex items-center gap-6 text-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-black inline-block"></span>
            Current Week <strong>$58,211</strong>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#A8C5DA] inline-block"></span>
            Previous Week <strong>$68,768</strong>
          </span>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis ticks={[0, 10, 20, 30]} tickFormatter={(v) => `${v}M`} />
          <Tooltip />

          {/* Previous Week */}
          <Line
            type="monotone"
            dataKey="previous"
            stroke="#A8C5DA"
            strokeWidth={3}
            dot={false}
          />

          {/* Current Week */}
          <Line
            type="monotone"
            dataKey="current"
            stroke="#000000"
            strokeWidth={3}
            dot={false}
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default RevenueChart;
