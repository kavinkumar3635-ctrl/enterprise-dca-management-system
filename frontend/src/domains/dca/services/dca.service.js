import { dcaSummaryMock } from "../../../mocks/dcaSummary.mock";
import { dcaDetailsMock } from "../../../mocks/dcaDetails.mock";

export const getDcaSummary = async () => {
  return Promise.resolve(dcaSummaryMock);
};

export const getDcaDetails = async (dcaId) => {
  return Promise.resolve(dcaDetailsMock[dcaId] || []);
};
