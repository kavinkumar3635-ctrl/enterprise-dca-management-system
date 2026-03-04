import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import AppHeader from "./AppHeader";

const MainLayout = () => {
  return (
    <div
  style={{
    display: "flex",
    minHeight: "100vh",
    backgroundImage: "url('/src/assets/images/common/city-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "var(--text-primary)",
  }}
>

      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* RIGHT SIDE (HEADER + CONTENT) */}
      <div
  style={{
    flex: 1,
    display: "flex",
    flexDirection: "column",
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(4px)",
  }}
>

        {/* GLOBAL APPLICATION HEADER */}
        <AppHeader />

        {/* PAGE CONTENT */}
        <main
          style={{
            flex: 1,
            padding: "24px",
            overflowY: "auto",
            background: "var(--bg-main)"
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
