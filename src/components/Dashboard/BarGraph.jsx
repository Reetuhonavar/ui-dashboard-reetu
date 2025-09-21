import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", projection: 16, actual: 4 },
  { month: "Feb", projection: 20, actual: 5 },
  { month: "Mar", projection: 17, actual: 4 },
  { month: "Apr", projection: 22, actual: 6 },
  { month: "May", projection: 13, actual: 5 },
  { month: "Jun", projection: 18, actual: 4 },
];

function BarGraph() {
  return (
    <div style={{ backgroundColor: "#F7F9FB", padding: "10px", borderRadius: "8px" }}>
      <ResponsiveContainer width="100%" height={242}>
        <BarChart
          data={data}
          margin={{ top: 50, right: 20, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis
            ticks={[0, 10, 20, 30]}
            tickFormatter={(value) => `${value}M`}
          />
          <Tooltip />

          {/* Title */}
          <text
            x="50%"
            y={20}
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fontSize: "16px", fontWeight: "bold" }}
          >
            Projections vs Actuals
          </text>

          <Bar dataKey="projection" stackId="a" fill="#A8C5DA" barSize={30} />
          <Bar dataKey="actual" stackId="a" fill="#CFDFEA" barSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BarGraph;
