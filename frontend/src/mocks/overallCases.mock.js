// src/mocks/overallCases.mock.js

export const overallCasesMock = [
  {
    customer_id: "CUST101",
    customer_name: "Ravi Kumar",
    invoice_id: "INV9001",
    city: "Chennai",
    dca: "DCA Alpha",
    outstanding: 45000,
    status: "In Progress",
    details: {
      dynamic_score: 82,
      sla: "At Risk",
      call: "Monday",
      email: "Sent",
      home_visit: "Yet"
    }
  },
  {
    customer_id: "CUST102",
    customer_name: "Anitha",
    invoice_id: "INV9002",
    city: "Madurai",
    dca: "DCA Beta",
    outstanding: 0,
    status: "Closed",
    details: {
      dynamic_score: 95,
      sla: "On Track",
      call: "Friday",
      email: "Sent",
      home_visit: "Done"
    }
  },
  {
    customer_id: "CUST103",
    customer_name: "Suresh",
    invoice_id: "INV9003",
    city: "Coimbatore",
    dca: "DCA Gamma",
    outstanding: 32000,
    status: "In Progress",
    details: {
      // intentionally empty to test "-"
    }
  }
];
