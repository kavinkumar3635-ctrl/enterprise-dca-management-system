import { useEffect, useState } from "react";
import PageHeader from "../../../shared/components/PageHeader";
import DashboardCard from "../../../shared/components/ui/DashboardCard";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") !== "light"
  );

  // 🔥 APPLY THEME GLOBALLY
  useEffect(() => {
    const theme = darkMode ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [darkMode]);

  return (
    <div
      style={{
        padding: "24px",
        maxWidth: "720px",
        color: "var(--text-primary)"
      }}
    >
      <PageHeader
        title="Settings"
        subtitle="Manage your dashboard preferences"
      />

      {/* APPEARANCE */}
      <DashboardCard title="Appearance">
        {/* DARK MODE TOGGLE */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px"
          }}
        >
          <div>
            <div style={{ fontWeight: 600 }}>Dark Mode</div>
            <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
              Toggle between light and dark theme
            </div>
          </div>

          <label style={{ cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              hidden
            />
            <div
              style={{
                width: "44px",
                height: "22px",
                borderRadius: "999px",
                background: darkMode ? "#22c55e" : "#cbd5f5",
                position: "relative"
              }}
            >
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background: "#fff",
                  position: "absolute",
                  top: "2px",
                  left: darkMode ? "24px" : "2px",
                  transition: "all 0.2s"
                }}
              />
            </div>
          </label>
        </div>

        {/* QUICK SELECT */}
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={() => setDarkMode(false)}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid var(--border-color)",
              background: !darkMode ? "#e5e7eb" : "transparent",
              cursor: "pointer"
            }}
          >
            ☀️ Light
          </button>

          <button
            onClick={() => setDarkMode(true)}
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid var(--border-color)",
              background: darkMode ? "#1f2937" : "transparent",
              color: "var(--text-primary)",
              cursor: "pointer"
            }}
          >
            🌙 Dark
          </button>
        </div>
      </DashboardCard>
    </div>
  );
};

export default Settings;
