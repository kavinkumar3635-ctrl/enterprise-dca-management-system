import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../shared/components/layout/MainLayout";
import ProtectedRoute from "./guards/ProtectedRoute";

// 🔓 Login
import LoginPage from "./pages/LoginPage";

// 🏠 Dashboards
import Dashboard from "../domains/payment/pages/Dashboard";
import DCADashboard from "../roles/dca/pages/DCADashboard";

// 🚚 FedEx – Case Management
import OverallCasesPage from "../roles/fedex/pages/OverallCasesPage";
import AssignCases from "../domains/customer/pages/AssignCases";

// 🧑‍💼 FedEx – DCA
import ManageDca from "../domains/dca/pages/ManageDca";
import DcaDetails from "../domains/dca/pages/DcaDetails";

// 📑 FedEx – Reports
import Reports from "../domains/reports/pages/Reports";
import ReportDetails from "../domains/reports/pages/ReportDetails";

// ⚙️ Settings
import Settings from "../domains/payment/pages/Settings";

const Router = () => (
  <BrowserRouter>
    <Routes>

      {/* 🔓 PUBLIC */}
      <Route path="/login" element={<LoginPage />} />

      {/* 🔒 PROTECTED APP SHELL */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >

        {/* ✅ FEDEX DASHBOARD (DEFAULT ROOT) */}
        <Route
          index
          element={
            <ProtectedRoute role="FEDEX">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* ✅ DCA DASHBOARD */}
        <Route
          path="dca/dashboard"
          element={
            <ProtectedRoute role="DCA">
              <DCADashboard />
            </ProtectedRoute>
          }
        />

        {/* 🚚 FEDEX – CASES */}
        <Route
          path="fedex/overall-cases"
          element={
            <ProtectedRoute role="FEDEX">
              <OverallCasesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="fedex/assign-cases"
          element={
            <ProtectedRoute role="FEDEX">
              <AssignCases />
            </ProtectedRoute>
          }
        />

        {/* 🧑‍💼 FEDEX – MANAGE DCA */}
        <Route
          path="fedex/manage-dca"
          element={
            <ProtectedRoute role="FEDEX">
              <ManageDca />
            </ProtectedRoute>
          }
        />

        <Route
          path="fedex/manage-dca/:dcaId"
          element={
            <ProtectedRoute role="FEDEX">
              <DcaDetails />
            </ProtectedRoute>
          }
        />

        {/* 📑 FEDEX – REPORTS */}
        <Route
          path="fedex/reports"
          element={
            <ProtectedRoute role="FEDEX">
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="fedex/reports/:type"
          element={
            <ProtectedRoute role="FEDEX">
              <ReportDetails />
            </ProtectedRoute>
          }
        />

        {/* ⚙️ COMMON */}
        <Route
          path="settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

      </Route>
    </Routes>
  </BrowserRouter>
);

export default Router;
