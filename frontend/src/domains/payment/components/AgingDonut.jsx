import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"];

const AgingDonut = ({ data }) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}
    >
      {/* DONUT */}
      <PieChart width={260} height={220}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={3}
          stroke="none"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>

        {/* CENTER TEXT */}
        <text
          x="50%"
          y="48%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#ffffff"
          fontSize="18"
          fontWeight="600"
        >
          {total.toLocaleString()}
        </text>
        <text
          x="50%"
          y="58%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#94a3b8"
          fontSize="12"
        >
          Total
        </text>

        {/* TOOLTIP */}
        <Tooltip
          cursor={false}
          contentStyle={{
            background: "#e7e8ebe3",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            color: "#fff",
            fontSize: "12px"
          }}
          formatter={(value, name) => [
            `${value} cases (${((value / total) * 100).toFixed(1)}%)`,
            name
          ]}
        />
      </PieChart>

      {/* LEGEND */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginTop: "8px",
          fontSize: "12px",
          color: "#94a3b8"
        }}
      >
        {data.map((item, i) => (
          <div
            key={item.label}
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: COLORS[i]
              }}
            />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgingDonut;
