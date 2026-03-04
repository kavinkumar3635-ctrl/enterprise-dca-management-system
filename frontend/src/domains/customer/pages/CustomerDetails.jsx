import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOverallCaseByCustomerId } from "../services/overallCases.service";

const CustomerDetails = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetails = async () => {
      const result = await getOverallCaseByCustomerId(customerId);
      setData(result);
      setLoading(false);
    };
    loadDetails();
  }, [customerId]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!data) {
    return <div>No customer found</div>;
  }

  const details = data.details || {};

  // helper → show "-" if value missing
  const show = (value) => value ?? "-";

  return (
    <div style={{ padding: "20px" }}>
      <h2>Customer Details</h2>

      <button onClick={() => navigate(-1)} style={{ marginBottom: "15px" }}>
        ← Back
      </button>

      <table border="1" cellPadding="10" cellSpacing="0">
        <tbody>
          <tr>
            <td><b>Customer ID</b></td>
            <td>{data.customer_id}</td>
          </tr>
          <tr>
            <td><b>Dynamic Score</b></td>
            <td>{show(details.dynamic_score)}</td>
          </tr>
          <tr>
            <td><b>Outstanding Amount</b></td>
            <td>₹ {show(data.outstanding)}</td>
          </tr>
          <tr>
            <td><b>SLA</b></td>
            <td>{show(details.sla)}</td>
          </tr>
          <tr>
            <td><b>Call</b></td>
            <td>{show(details.call)}</td>
          </tr>
          <tr>
            <td><b>Email</b></td>
            <td>{show(details.email)}</td>
          </tr>
          <tr>
            <td><b>Home Visit</b></td>
            <td>{show(details.home_visit)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CustomerDetails;
