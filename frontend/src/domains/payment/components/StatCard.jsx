const StatCard = ({ title, value, gradient, icon }) => {
  return (
    <div
      style={{
        flex: 1,
        minHeight: "96px",
        padding: "18px 22px",
        borderRadius: "14px",
        background: gradient,                 // ✅ REQUIRED
        color: "#ffffff",
        position: "relative",

        boxShadow: `
          0 10px 30px rgba(0,0,0,0.55),
          0 0 36px rgba(255,255,255,0.18)
        `
      }}
    >
      {/* ICON */}
      <div
        style={{
          position: "absolute",
          top: "14px",
          right: "16px",
          fontSize: "22px",
          opacity: 0.25
        }}
      >
        {icon}
      </div>

      {/* TITLE */}
      <div style={{ fontSize: "13px", opacity: 0.9 }}>
        {title}
      </div>

      {/* VALUE */}
      <div
        style={{
          marginTop: "10px",
          fontSize: "26px",
          fontWeight: 700
        }}
      >
        {value}
      </div>
    </div>
  );
};

export default StatCard;
