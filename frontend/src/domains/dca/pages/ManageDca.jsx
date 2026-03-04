import React, { useEffect, useState } from "react";
import { getDcaSummary } from "../services/dca.service";
import { useNavigate } from "react-router-dom";

const badge = (bg) => ({
  background: bg,
  color: "#fff",
  padding: "4px 10px",
  borderRadius: "12px",
  fontSize: "12px"
});

const ManageDca = () => {
  const [dcas, setDcas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getDcaSummary().then(setDcas);
  }, []);

  return (
    <div>
      <h2>Monitor Cases</h2>

      <table width="100%" border="1" cellPadding="10">
        <thead>
          <tr>
            <th>DCA Name</th>
            <th>Total Cases</th>
            <th>Completed</th>
            <th>Recovery %</th>
            <th>Remaining Load</th>
          </tr>
        </thead>
        <tbody>
  {dcas.length === 0 ? (
    <tr>
      <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
        No DCA data available
      </td>
    </tr>
  ) : (
    dcas.map(d => (
      <tr
        key={d.dcaId}
        style={{ cursor: "pointer" }}
        onClick={() => navigate(`/fedex/manage-dca/${d.dcaId}`)}
      >
        <td><b>{d.dcaName}</b></td>
        <td>{d.totalCases}</td>
        <td>
          <span style={badge("#16a34a")}>{d.completedCases}</span>
        </td>
        <td>
          <span style={badge("#2563eb")}>{d.recoveryPercent}%</span>
        </td>
        <td>
          <span style={badge("#dc2626")}>{d.remainingLoad}</span>
        </td>
      </tr>
    ))
  )}
</tbody>

      </table>
    </div>
  );
};

export default ManageDca;
