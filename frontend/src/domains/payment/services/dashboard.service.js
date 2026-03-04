import { apiGet } from "../../../shared/services/apiClient";

export function fetchDashboardData() {
  return apiGet("/api/dashboard");
}
