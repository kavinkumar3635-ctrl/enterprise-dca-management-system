const PageHeader = ({ title, subtitle }) => (
  <div style={{ marginBottom: "24px" }}>
    <h1
      style={{
        margin: 0,
        fontSize: "22px",
        fontWeight: 600,
        color: "#e5e7eb"
      }}
    >
      {title}
    </h1>

    <p
      style={{
        marginTop: "6px",
        fontSize: "13px",
        color: "#9ca3af"
      }}
    >
      {subtitle}
    </p>
  </div>
);

export default PageHeader;
