import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDcaDetails } from "../services/dca.service";

const show = (v) => v || "-";

// ✅ Priority mapping to whole numbers
const priorityToScore = (priority) => {
  if (priority === "High") return 80;
  if (priority === "Medium") return 60;
  if (priority === "Low") return 40;
  return "-";
};

const DcaDetails = () => {
  const { dcaId } = useParams();
  const [cases, setCases] = useState([]);

  useEffect(() => {
    getDcaDetails(dcaId).then(setCases);
  }, [dcaId]);

  return (
    <div>
      <h2>Case Details</h2>

      <table width="100%" border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Customer ID</th>
            <th>Name</th>
            <th>Priority</th>
            <th>Deadline</th>
            <th>Call</th>
            <th>Email</th>
            <th>Visit</th>
            <th>Case Details</th>
          </tr>
        </thead>

        <tbody>
          {cases.map((c, i) => (
            <tr key={i}>
              <td>{c.customer_id}</td>
              <td>{c.customer_name}</td>
              <td>{priorityToScore(c.priority)}</td>
              <td>{show(c.deadline)}</td>
              <td>{show(c.call)}</td>
              <td>{show(c.email)}</td>
              <td>{show(c.visit)}</td>
              <td>{c.close_details ? "Closed" : "Open"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DcaDetails;
