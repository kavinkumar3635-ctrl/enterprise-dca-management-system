import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const role = localStorage.getItem("role");

  return (
    <aside style={styles.sidebar}>
      <h3 style={styles.title}>Menu</h3>

      {/* FEDEX MENU */}
      {role === "FEDEX" && (
        <>
          <NavLink to="/" style={styles.link}>
            Dashboard
          </NavLink>

          <NavLink to="/fedex/overall-cases" style={styles.link}>
            Overall Cases
          </NavLink>

          <NavLink to="/fedex/assign-cases" style={styles.link}>
            Assign Cases
          </NavLink>

          <NavLink to="/fedex/manage-dca" style={styles.link}>
            Monitor Cases
          </NavLink>

          <NavLink to="/fedex/reports" style={styles.link}>
            Reports
          </NavLink>
        </>
      )}

      {/* DCA MENU */}
      {role === "DCA" && (
        <>
          <NavLink to="/dca" style={styles.link}>
            Dashboard
          </NavLink>

          {/* future */}
          {/* <NavLink to="/dca/assigned-cases" style={styles.link}>
            Assigned Cases
          </NavLink> */}
        </>
      )}
    </aside>
  );
};

export default Sidebar;

const styles = {
  sidebar: {
    width: "220px",
    background: "#0f172a",
    color: "#ffffff",
    padding: "20px",
  },
  title: {
    marginBottom: "20px",
    fontSize: "18px",
    fontWeight: "600",
  },
  link: {
    display: "block",
    padding: "10px 12px",
    marginBottom: "8px",
    borderRadius: "6px",
    color: "#ffffff",
    textDecoration: "none",
    cursor: "pointer",
  },
};
