import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginMock } from "../../shared/services/authMock";
import "./login.css"; // hover + active styles

const LoginPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("FEDEX");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const res = loginMock(role);
    localStorage.setItem("token", res.token);
    localStorage.setItem("role", res.role);

    if (res.role === "FEDEX") navigate("/");
    if (res.role === "DCA") navigate("/dca");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>Sign in</h2>
        <p style={styles.subtitle}>Choose member type and continue.</p>

        {/* Member Type */}
        <label style={styles.label}>Member type</label>
        <div style={styles.memberRow}>
          <button
            className={`member-btn ${role === "FEDEX" ? "active" : ""}`}
            onClick={() => setRole("FEDEX")}
          >
            🏢 Enterprise
          </button>

          <button
            className={`member-btn ${role === "DCA" ? "active" : ""}`}
            onClick={() => setRole("DCA")}
          >
            🏦 DCA
          </button>
        </div>

        {/* Email */}
        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <label style={styles.label}>Password</label>
        <input
          type="password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.loginBtn} onClick={handleLogin}>
          Secure Login →
        </button>
      </div>
    </div>
  );
};

export default LoginPage;

/* ===== UPDATED INLINE STYLES (SCALED UP) ===== */
const styles = {
  wrapper: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: "url('/src/assets/images/common/city-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },

  card: {
    width: "460px",              // ⬆️ increased
    padding: "36px",             // ⬆️ increased
    borderRadius: "18px",
    background: "rgba(255,255,255,0.96)",
    boxShadow: "0 30px 80px rgba(0,0,0,0.35)",
    backdropFilter: "blur(8px)",
    color: "#111827",
  },

  title: {
    marginBottom: "6px",
    fontSize: "28px",             // ⬆️ increased
    fontWeight: "700",
  },

  subtitle: {
    marginBottom: "26px",         // ⬆️ more spacing
    color: "#6b7280",
    fontSize: "16px",             // ⬆️ increased
  },

  label: {
    display: "block",
    marginBottom: "8px",
    fontSize: "16px",             // ⬆️ increased
    fontWeight: "500",
    color: "#374151",
  },

  memberRow: {
    display: "flex",
    gap: "14px",
    marginBottom: "22px",
  },

  input: {
    width: "100%",
    height: "52px",               // ⬆️ increased
    padding: "0 16px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    marginBottom: "18px",
    fontSize: "16px",             // ⬆️ increased
    color: "#111827",
  },

  loginBtn: {
    width: "100%",
    height: "56px",               // ⬆️ increased
    borderRadius: "14px",
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: "600",
    fontSize: "17px",             // ⬆️ increased
    cursor: "pointer",
    marginTop: "14px",
  },
};
