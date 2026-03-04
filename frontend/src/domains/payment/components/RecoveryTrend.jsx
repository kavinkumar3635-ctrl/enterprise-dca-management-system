import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, ResponsiveContainer
} from "recharts";

const RecoveryTrend = ({ data }) => (
  <ResponsiveContainer width="100%" height={320}>
    <LineChart data={data}>
      
      <XAxis dataKey="month" stroke="#94a3b8" />
      <YAxis stroke="#94a3b8" />

      <Tooltip
        contentStyle={{
          background: "#020617",
          border: "1px solid #1e293b",
          color: "#fff"
        }}
        formatter={(val) => [`₹${val.toLocaleString()}`, "Recovered"]}
      />

      <Line
        type="monotone"
        dataKey="amount"
        stroke="#22c55e"
        strokeWidth={3}
        dot={{ r: 4 }}
        activeDot={{ r: 7 }}
      />
    </LineChart>
  </ResponsiveContainer>
);

export default RecoveryTrend;
