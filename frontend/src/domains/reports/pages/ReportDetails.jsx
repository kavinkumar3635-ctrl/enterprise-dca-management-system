import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getReportDetails } from "../services/reports.service";

const boxStyle = {
  border: "1px solid #334155",
  borderRadius: "12px",
  padding: "20px",
  backgroundColor: "#020617",
  color: "#e5e7eb",
  marginBottom: "20px"
};

const ReportDetails = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);

  useEffect(() => {
    getReportDetails(type).then(setReport);
  }, [type]);

  if (!report) {
    return <div>Loading report...</div>;
  }

  return (
    <div>
      <h2>{report.title}</h2>

      <div style={boxStyle}>
        {report.details.map((item, index) => (
          <p key={index}>
            <b>{item.label}:</b> {item.value}
          </p>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/fedex/reports")}>
          Back to Reports
        </button>

        <button onClick={() => navigate("/")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ReportDetails;
