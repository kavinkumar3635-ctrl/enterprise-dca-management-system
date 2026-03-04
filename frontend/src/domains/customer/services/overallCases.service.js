// src/domains/customer/services/overallCases.service.js

import { overallCasesMock } from "../../../mocks/overallCases.mock";

/**
 * Get all overall cases
 * (Mock now, API later)
 */
export const getAllOverallCases = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(overallCasesMock);
    }, 300);
  });
};

/**
 * Get single case by customer_id
 * @param {string} customerId
 */
export const getOverallCaseByCustomerId = async (customerId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const result = overallCasesMock.find(
        (item) => item.customer_id === customerId
      );
      resolve(result || null);
    }, 300);
  });
};
