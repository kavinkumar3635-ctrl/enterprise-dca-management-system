const DashboardCard = ({ title, children }) => {
  return (
    <div className="glow-card" style={{ padding: "16px" }}>
      <h4 style={{ marginBottom: "12px", color: "#fff" }}>{title}</h4>
      {children}
    </div>
  );
};

export default DashboardCard;
