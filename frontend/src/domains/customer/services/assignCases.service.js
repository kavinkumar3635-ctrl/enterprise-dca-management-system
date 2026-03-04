import { assignCasePreviewMock } from "../../../mocks/assignCases.mock";
import { dcaRecommendationMock } from "../../../mocks/dcaRecommendation.mock";

export const getAssignCasePreview = async () => {
  return Promise.resolve(assignCasePreviewMock);
};

export const getDcaRecommendation = async (customerId) => {
  return Promise.resolve(dcaRecommendationMock[customerId]);
};
