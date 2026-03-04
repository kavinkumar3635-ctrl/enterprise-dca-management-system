import { useNavigate } from "react-router-dom";

const AppHeader = () => {
  const navigate = useNavigate();

  // TEMP (later comes from auth context / backend)
  const user = {
    name: "John Anderson",
    role: "Case Manager",
    notifications: 3
  };

  const handleLogout = () => {
    // LATER:
    // localStorage.removeItem("token");
    // apiClient.post("/logout");
    navigate("/login");
  };

  return (
    <header
      style={{
        height: "56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        background: "linear-gradient(90deg, #020617, #020617)",
        borderBottom: "1px solid #1e293b"
      }}
    >
      {/* LEFT: BRAND */}
      <div
        style={{ color: "#22c55e", fontWeight: "700", cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        CaseFlow
      </div>

      {/* RIGHT SECTION */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        
        {/* NOTIFICATIONS */}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <span style={{ fontSize: "18px", color: "#e5e7eb" }}>🔔</span>

          {user.notifications > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-8px",
                background: "#ef4444",
                color: "#fff",
                fontSize: "10px",
                padding: "2px 6px",
                borderRadius: "12px"
              }}
            >
              {user.notifications}
            </span>
          )}
        </div>

        {/* USER INFO */}
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "#e5e7eb", fontSize: "14px" }}>
            {user.name}
          </div>
          <div style={{ color: "#94a3b8", fontSize: "12px" }}>
            {user.role}
          </div>
        </div>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          style={{
            background: "transparent",
            border: "1px solid #1e293b",
            color: "#e5e7eb",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default AppHeader;
