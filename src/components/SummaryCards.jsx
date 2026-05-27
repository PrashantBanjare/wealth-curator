// src/components/SummaryCards.jsx

import React from "react";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency", currency: "USD",
  }).format(amount);
}

function SummaryCard({ title, amount, badge, badgeColor }) {
  return (
    <div style={{
      background: "#131929",
      border: "1px solid #1e2d45",
      borderRadius: "12px",
      padding: "20px 24px",
      flex: 1,
    }}>
      <p style={{ color: "#64748b", fontSize: "11px", letterSpacing: "1.5px", marginBottom: "10px" }}>
        {title}
      </p>
      <h2 style={{ color: "#f1f5f9", fontSize: "26px", fontWeight: "700", marginBottom: "8px" }}>
        {formatCurrency(amount)}
      </h2>
      {badge && (
        <p style={{ color: badgeColor || "#10b981", fontSize: "12px" }}>
          {badge}
        </p>
      )}
    </div>
  );
}

function SummaryCards({ summary }) {
  if (!summary) return null;
  return (
    <div style={{ display: "flex", gap: "16px" }}>
      <SummaryCard
        title="TOTAL NET WORTH"
        amount={summary.netWorth}
        badge="▲ +12.4% vs last month"
        badgeColor="#10b981"
      />
      <SummaryCard
        title="MONTHLY SPENDING"
        amount={summary.totalSpending}
        badge="▲ +2.1% higher than avg"
        badgeColor="#f59e0b"
      />
      <SummaryCard
        title="TOTAL SAVINGS"
        amount={summary.totalSavings}
        badge="✓ On track for Q4 goal"
        badgeColor="#10b981"
      />
    </div>
  );
}

export default React.memo(SummaryCards);