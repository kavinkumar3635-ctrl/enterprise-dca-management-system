import React, { useEffect, useState } from "react";
import { getAllOverallCases } from "../services/overallCases.service";

const OverallCases = () => {
  const [cases, setCases] = useState([]);
  const [filteredCases, setFilteredCases] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await getAllOverallCases();
      setCases(data);
      setFilteredCases(data);
    };
    load();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchId(value);

    if (!value) {
      setFilteredCases(cases);
      return;
    }

    setFilteredCases(
      cases.filter(c => c.customer_id === value)
    );
  };

  const show = (v) => v ?? "-";

  return (
    <div style={{ position: "relative" }}>
      <h2>Overall Cases</h2>

      <input
        type="text"
        placeholder="Search by Customer ID"
        value={searchId}
        onChange={handleSearch}
        style={{ padding: "8px", width: "260px", marginBottom: "14px" }}
      />

      {/* TABLE */}
      <table width="100%" border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Customer ID</th>
            <th>Name</th>
            <th>Invoice ID</th>
            <th>City</th>
            <th>Amount</th>
            <th>Ageing</th>
            <th>Priority</th>
            <th>SLA Status</th>
            <th>Status</th>
            <th>Assigned DCA</th>
          </tr>
        </thead>

        <tbody>
          {filteredCases.map((c) => (
            <tr key={c.customer_id}>
              <td>{c.customer_id}</td>

              <td
                style={{ color: "#2563eb", cursor: "pointer" }}
                onClick={() => setSelectedCase(c)}
              >
                {c.customer_name}
              </td>

              <td>{c.invoice_id}</td>
              <td>{c.city}</td>
              <td>₹ {c.outstanding}</td>
              <td>90+</td>
              <td>{show(c.details?.dynamic_score)}</td>
              <td>{show(c.details?.sla)}</td>
              <td>{c.status}</td>
              <td>{c.dca}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {selectedCase && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setSelectedCase(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.4)",
              zIndex: 10
            }}
          />

          {/* Modal Card */}
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "#ffffff",
              color: "#111827",
              padding: "22px",
              width: "420px",
              borderRadius: "10px",
              zIndex: 11,
              boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
              fontSize: "14px"
            }}
          >
            <h3 style={{ marginBottom: "14px" }}>Case Details</h3>

            <p><b>Customer:</b> {selectedCase.customer_name}</p>
            <p><b>Customer ID:</b> {selectedCase.customer_id}</p>
            <p><b>Invoice ID:</b> {selectedCase.invoice_id}</p>
            <p><b>City:</b> {selectedCase.city}</p>
            <p><b>Status:</b> {selectedCase.status}</p>
            <p><b>Priority:</b> {show(selectedCase.details?.dynamic_score)}</p>
            <p><b>Ageing:</b> 90+</p>
            <p><b>SLA Status:</b> {show(selectedCase.details?.sla)}</p>
            <p><b>Total Amount:</b> ₹ {selectedCase.outstanding}</p>
            <p><b>Outstanding:</b> ₹ {selectedCase.outstanding}</p>

            <div style={{ textAlign: "right", marginTop: "16px" }}>
              <button
                onClick={() => setSelectedCase(null)}
                style={{
                  background: "#111827",
                  color: "#ffffff",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                CLOSE
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default OverallCases;
