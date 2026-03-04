import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

const COLORS = [
  "#3b82f6", "#22c55e", "#f59e0b", "#a855f7",
  "#06b6d4", "#ef4444", "#84cc16", "#eab308",
  "#0ea5e9", "#9333ea", "#14b8a6", "#f97316"
];

const formatAmount = (val) => {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(0)}K`;
  return val;
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div
      style={{
        background: "#020617",
        border: "1px solid #1e293b",
        padding: "10px",
        borderRadius: "8px",
        color: "#fff"
      }}
    >
      <div style={{ color: "#22c55e", fontWeight: "600" }}>
        {payload[0].payload.name}
      </div>
      <div>
        Recovered: ₹{payload[0].value.toLocaleString()}
      </div>
    </div>
  );
};

const RecoveryBar = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart
      data={data}
      barCategoryGap={24}
    >
      <XAxis
        dataKey="name"
        stroke="#94a3b8"
        interval={0}               // SHOW ALL DCAs
        angle={-25}
        textAnchor="end"
        height={80}
        tick={{ fontSize: 11 }}
      />

      <YAxis
        stroke="#94a3b8"
        tickFormatter={formatAmount}
      />

      <Tooltip
        cursor={false}             // ❌ REMOVE WHITE HOVER
        content={<CustomTooltip />}
      />

      <Bar
        dataKey="amount"
        radius={[6, 6, 0, 0]}
        isAnimationActive={false}
      >
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Bar>
    </BarChart>
  </ResponsiveContainer>
);

export default RecoveryBar;
