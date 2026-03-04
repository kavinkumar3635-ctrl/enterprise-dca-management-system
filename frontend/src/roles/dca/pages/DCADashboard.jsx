import DashboardCard from "../../../shared/components/ui/DashboardCard";
import PageHeader from "../../../shared/components/PageHeader";

const DCADashboard = () => {
  return (
    <div style={styles.container}>

      {/* Header */}
      <PageHeader
        title="DCA Dashboard"
        subtitle="Overview of assigned and handled cases"
      />

      {/* Summary Cards */}
      <div style={styles.cardGrid}>
        <DashboardCard title="Total Assigned" value={42} />
        <DashboardCard title="Pending Cases" value={18} />
        <DashboardCard title="Closed Cases" value={24} />
        <DashboardCard title="SLA Breaches" value={3} />
      </div>

      {/* Recent Assigned Cases */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Recent Assigned Cases</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Case ID</th>
              <th style={styles.th}>Customer Name</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>CASE-1001</td>
              <td style={styles.td}>Ramesh Kumar</td>
              <td style={styles.td}>₹12,500</td>
              <td style={styles.td}>Pending</td>
            </tr>
            <tr>
              <td style={styles.td}>CASE-1002</td>
              <td style={styles.td}>Suresh</td>
              <td style={styles.td}>₹8,000</td>
              <td style={styles.td}>In Progress</td>
            </tr>
            <tr>
              <td style={styles.td}>CASE-1003</td>
              <td style={styles.td}>Anitha</td>
              <td style={styles.td}>₹21,000</td>
              <td style={styles.td}>Closed</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Quick Actions */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Quick Actions</h3>
        <div style={styles.actions}>
          <button style={styles.primaryBtn}>View Assigned Cases</button>
          <button style={styles.secondaryBtn}>Update Case Status</button>
        </div>
      </div>

    </div>
  );
};

export default DCADashboard;

/* ================= STYLES ================= */

const styles = {
  container: {
    padding: "24px",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    marginBottom: "32px",
  },
  section: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    marginBottom: "24px",
  },
  sectionTitle: {
    marginBottom: "12px",
    fontWeight: "600",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "10px",
    borderBottom: "1px solid #e5e7eb",
    fontWeight: "600",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #f1f5f9",
  },
  actions: {
    display: "flex",
    gap: "12px",
  },
  primaryBtn: {
    padding: "10px 16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
  },
  secondaryBtn: {
    padding: "10px 16px",
    borderRadius: "6px",
    border: "1px solid #2563eb",
    backgroundColor: "#ffffff",
    color: "#2563eb",
    cursor: "pointer",
  },
};
