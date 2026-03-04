import { useEffect, useState } from "react";
import { fetchDashboardData } from "../services/dashboard.service";

import StatCard from "../components/StatCard";
import AgingDonut from "../components/AgingDonut";
import RecoveryBar from "../components/RecoveryBar";
import RecoveryTrend from "../components/RecoveryTrend";
import DashboardCard from "../../../shared/components/ui/DashboardCard";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData()
      .then((res) => {
        setData(res);
        setError(null);
      })
      .catch((err) => {
        console.error("Dashboard API failed:", err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  /* ---------- LOADING STATE ---------- */
  if (loading) {
    return (
      <div style={{ padding: "24px", color: "#94a3b8" }}>
        Loading dashboard...
      </div>
    );
  }

  /* ---------- ERROR STATE ---------- */
  if (error) {
    return (
      <div style={{ padding: "24px", color: "#ef4444" }}>
        <h2>Dashboard failed to load</h2>
        <p>{error}</p>
      </div>
    );
  }

  /* ---------- SUCCESS STATE ---------- */
  return (
    <div style={{ padding: "24px", color: "#fff" }}>

      {/* HEADER */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 700 }}>
          Dashboard
        </h1>
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>
          Overview of case management metrics
        </p>
      </div>

      {/* STATS */}
      <div style={{ display: "flex", gap: "16px" }}>
        <StatCard
          title="Open Cases"
          value={data.stats.openCases}
          gradient="linear-gradient(135deg, #2563eb, #1e40af)"
          icon="📦"
        />
        <StatCard
          title="Completed Cases"
          value={data.stats.completedCases}
          gradient="linear-gradient(135deg, #16a34a, #065f46)"
          icon="✔️"
        />
        <StatCard
          title="Pending Cases"
          value={data.stats.pendingCases}
          gradient="linear-gradient(135deg, #f97316, #c2410c)"
          icon="⏳"
        />
        <StatCard
          title="SLA Breach"
          value={data.stats.slaBreaches}
          gradient="linear-gradient(135deg, #dc2626, #7f1d1d)"
          icon="⚠️"
        />
      </div>

      {/* AGING + DCA */}
      <div style={{ display: "flex", gap: "20px", marginTop: "28px" }}>
        <div style={{ flex: 1 }}>
          <DashboardCard title="Aging Buckets">
            <AgingDonut data={data.agingBuckets} />
          </DashboardCard>
        </div>

        <div style={{ flex: 2 }}>
          <DashboardCard title="DCA Recovery Amount">
            <RecoveryBar data={data.recoveryByDca} />
          </DashboardCard>
        </div>
      </div>

      {/* TREND */}
      <div style={{ marginTop: "28px" }}>
        <DashboardCard title="Amount Recovered Trend">
          <RecoveryTrend data={data.recoveryTrend} />
        </DashboardCard>
      </div>

    </div>
  );
};

export default Dashboard;
