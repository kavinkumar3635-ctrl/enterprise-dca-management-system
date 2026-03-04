import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getReportsSummary } from "../services/reports.service";

const cardStyle = {
  border: "1px solid #334155",
  borderRadius: "12px",
  padding: "16px",
  backgroundColor: "#020617",
  color: "#e5e7eb"
};

const Reports = () => {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getReportsSummary().then(setReports);
  }, []);

  return (
    <div>
      <h2>Reports</h2>
      <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
        Analytical reports generated from collections and recovery data.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px"
        }}
      >
        {reports.map((r) => (
          <div key={r.type} style={cardStyle}>
            <h4>{r.title}</h4>
            <p style={{ color: "#cbd5f5" }}>{r.summary}</p>

            <button
              style={{ marginTop: "12px" }}
              onClick={() => navigate(`/fedex/reports/${r.type}`)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;
