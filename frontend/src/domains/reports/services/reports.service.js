import { reportsSummaryMock } from "../../../mocks/reportsSummary.mock";
import { reportsDetailsMock } from "../../../mocks/reportsDetails.mock";

// Reports landing page (cards)
export const getReportsSummary = async () => {
  return Promise.resolve(reportsSummaryMock);
};

// Individual report details page
export const getReportDetails = async (type) => {
  return Promise.resolve(reportsDetailsMock[type]);
};
