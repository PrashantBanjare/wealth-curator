export const summary = {
  netWorth: 124500,
  totalSpending: 3240,
  totalSavings: 8600,
};

export const transactions = [
  { id: 1, name: "Netflix", category: "Subscriptions", amount: -15.99, date: "2026-05-01" },
  { id: 2, name: "Salary", category: "Income", amount: 4500, date: "2026-05-02" },
  { id: 3, name: "Grocery Store", category: "Food", amount: -120.5, date: "2026-05-03" },
  { id: 4, name: "Spotify", category: "Subscriptions", amount: -9.99, date: "2026-05-04" },
  { id: 5, name: "Electric Bill", category: "Utilities", amount: -85.0, date: "2026-05-05" },
  { id: 6, name: "Amazon", category: "Shopping", amount: -240.0, date: "2026-05-06" },
];

export const insights = [
  {
    id: 1,
    type: "warning",
    message: "You can save $180 annually by removing duplicate subscriptions.",
  },
  {
    id: 2,
    type: "info",
    message: "Your tech stock exposure increased by 14% this month.",
  },
  {
    id: 3,
    type: "success",
    message: "You are on track to hit your savings goal by August.",
  },
];

export const alerts = [
  { id: 1, message: "Unusual transaction detected: $240 on Amazon", severity: "high" },
  { id: 2, message: "Credit card bill due in 3 days", severity: "medium" },
];