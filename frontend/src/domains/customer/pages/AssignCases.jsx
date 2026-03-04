import React, { useEffect, useState } from "react";
import {
  getAssignCasePreview,
  getDcaRecommendation
} from "../services/assignCases.service";

const DCA_NAME_MAP = {
  201: "DCA Alpha",
  202: "DCA Beta",
  203: "DCA Gamma"
};

const AssignCases = () => {
  const [cases, setCases] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [sidePanelData, setSidePanelData] = useState([]);
  const [openPanel, setOpenPanel] = useState(false);

  useEffect(() => {
    getAssignCasePreview().then(setCases);
  }, []);

  // toggle single checkbox
  const toggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Assign Case button (select all unassigned + open panel)
  const assignAll = async () => {
    const unassigned = cases.filter(c => !c.assigned);
    const allIds = unassigned.map(c => c.customerId);
    setSelectedIds(allIds);

    const panelData = await Promise.all(
      unassigned.map(async (c) => {
        const dca = await getDcaRecommendation(c.customerId);
        return {
          customerId: c.customerId,
          dcaId: dca.recommendedDcaId
        };
      })
    );

    setSidePanelData(panelData);
    setOpenPanel(true);
  };

  // change DCA selection
  const updateDca = (customerId, newDcaId) => {
    setSidePanelData(prev =>
      prev.map(item =>
        item.customerId === customerId
          ? { ...item, dcaId: Number(newDcaId) }
          : item
      )
    );
  };

  // ✅ CONFIRM ASSIGN (FINAL, CLEAN)
  const confirmAssign = () => {
    // backend-ready payload
    const payload = sidePanelData.map(item => ({
      customerId: item.customerId,
      assignedDcaId: item.dcaId
    }));
    console.log("ASSIGN PAYLOAD (for backend)", payload);

    // update table state
    setCases(prev =>
      prev.map(c => {
        const match = sidePanelData.find(
          s => s.customerId === c.customerId
        );
        if (!match) return c;

        return {
          ...c,
          assigned: true,
          assignedDcaId: match.dcaId,
          assignedDcaName: DCA_NAME_MAP[match.dcaId]
        };
      })
    );

    // reset UI
    setSelectedIds([]);
    setSidePanelData([]);
    setOpenPanel(false);
  };

  return (
    <div style={{ display: "flex" }}>
      {/* TABLE */}
      <div style={{ flex: 1 }}>
        <h2>Assign Cases</h2>

        <button
          onClick={assignAll}
          style={{ float: "right", marginBottom: "10px" }}
        >
          Assign Case
        </button>

        <table width="100%" border="1" cellPadding="8">
          <thead>
            <tr>
              <th></th>
              <th>Customer ID</th>
              <th>Name</th>
              <th>City</th>
              <th>Region</th>
              <th>Outstanding</th>
              <th>Ageing</th>
              <th>Priority</th>
              <th>Assigned</th>
              <th>Assigned DCA</th>
            </tr>
          </thead>

          <tbody>
            {cases.map(c => (
              <tr
                key={c.customerId}
                style={{ opacity: c.assigned ? 0.6 : 1 }}
              >
                <td>
                  {!c.assigned && (
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(c.customerId)}
                      onChange={() => toggleSelect(c.customerId)}
                    />
                  )}
                </td>
                <td>{c.customerId}</td>
                <td>{c.customerName}</td>
                <td>{c.city}</td>
                <td>{c.accountRegion}</td>
                <td>₹ {c.outstandingAmount}</td>
                <td>{c.ageingBucket}</td>
                <td>{c.staticPriorityScore}</td>
                <td>{c.assigned ? "Yes" : "-"}</td>
                <td>{c.assignedDcaName || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* SIDE PANEL */}
      {openPanel && (
        <div
          style={{
            width: "320px",
            padding: "16px",
            borderLeft: "1px solid #ccc"
          }}
        >
          <h3>Assignment Preview</h3>

          {sidePanelData.map(item => (
            <div key={item.customerId} style={{ marginBottom: "12px" }}>
              <div>Case ID: {item.customerId}</div>

              <select
                value={item.dcaId}
                onChange={(e) =>
                  updateDca(item.customerId, e.target.value)
                }
              >
                <option value="201">DCA Alpha</option>
                <option value="202">DCA Beta</option>
                <option value="203">DCA Gamma</option>
              </select>
            </div>
          ))}

          <button
            onClick={confirmAssign}
            style={{ marginTop: "20px", width: "100%" }}
          >
            Confirm Assign Case
          </button>
        </div>
      )}
    </div>
  );
};

export default AssignCases;
