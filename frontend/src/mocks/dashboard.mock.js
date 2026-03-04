export const dashboardMockData = {
  stats: {
    openCases: 1247,
    completedCases: 3892,
    pendingCases: 456,
    slaBreach: 89
  },

  agingBuckets: [
    { label: "0-30 Days", value: 420 },
    { label: "31-60 Days", value: 310 },
    { label: "61-90 Days", value: 220 },
    { label: "90+ Days", value: 120 }
  ],

  recoveryByDca: [
  { name: "Axis Corp", amount: 550000 },
  { name: "Blue LLC", amount: 720000 },
  { name: "Gamma Inc", amount: 610000 },
  { name: "Delta Partners", amount: 791000 },
  { name: "Golden Group", amount: 1320000 },
  { name: "Zeta Holdings", amount: 1890000 },
  { name: "Eta Finance", amount: 430000 },
  { name: "Theta Bank", amount: 980000 },
  { name: "Iota Trust", amount: 1200000 },
  { name: "Kappa Ventures", amount: 1560000 },
  { name: "Lambda Credit", amount: 840000 },
  { name: "Mu Investments", amount: 2200000 }
],

  recoveryTrend: [
    { month: "Jan", amount: 20000 },
    { month: "Feb", amount: 45000 },
    { month: "Mar", amount: 80000 },
    { month: "Apr", amount: 120000 },
    { month: "May", amount: 160000 }
  ]
};
