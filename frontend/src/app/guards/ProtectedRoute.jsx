import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const location = useLocation();

  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // 🔒 Not logged in
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 🚫 Logged in but wrong role
  if (role && userRole !== role) {
    // redirect safely based on role
    return (
      <Navigate
        to={userRole === "DCA" ? "/dca/dashboard" : "/"}
        replace
      />
    );
  }

  // ✅ Allowed
  return children;
}
