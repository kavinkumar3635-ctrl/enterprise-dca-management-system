import React from "react";
import ReactDOM from "react-dom/client";
import AppRoot from "./app/AppRoot";

import "./index.css";
import "./styles/theme.css";
import "./styles/dashboard.css";   // ✅ ADD THIS LINE

document.documentElement.setAttribute("data-theme", "dark");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppRoot />
  </React.StrictMode>
);
