// src/components/SpendingComposition.jsx

import React from "react";

const spendingData = [
  { label: "Housing & Utilities", percent: 42, color: "#2563eb" },
  { label: "Dining & Leisure",    percent: 18, color: "#f97316" },
  { label: "Investments",         percent: 25, color: "#10b981" },
  { label: "Transportation",      percent: 15, color: "#94a3b8" },
];

function SpendingBar({ item }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "6px",
      }}>
        <p style={{ color: "#94a3b8", fontSize: "13px" }}>{item.label}</p>
        <p style={{ color: "#f1f5f9", fontSize: "13px", fontWeight: "600" }}>
          {item.percent}%
        </p>
      </div>
      <div style={{
        background: "#1e2d45",
        borderRadius: "4px",
        height: "6px",
        width: "100%",
      }}>
        <div style={{
          background: item.color,
          borderRadius: "4px",
          height: "6px",
          width: `${item.percent}%`,
          transition: "width 0.6s ease",
        }} />
      </div>
    </div>
  );
}

function SpendingComposition() {
  return (
    <div style={{
      background: "#131929",
      border: "1px solid #1e2d45",
      borderRadius: "12px",
      padding: "20px 24px",
      marginBottom: "24px",
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px",
      }}>
        <h3 style={{ color: "#f1f5f9", fontSize: "15px", fontWeight: "600" }}>
          Spending Composition
        </h3>
        <span style={{ color: "#2563eb", fontSize: "12px", cursor: "pointer" }}>
          View All
        </span>
      </div>

      {spendingData.map((item) => (
        <SpendingBar key={item.label} item={item} />
      ))}

      {/* Editor Note */}
      <div style={{
        background: "#0a0f1e",
        border: "1px solid #1e2d45",
        borderRadius: "8px",
        padding: "12px 14px",
        marginTop: "8px",
      }}>
        <p style={{ color: "#64748b", fontSize: "10px", letterSpacing: "1px", marginBottom: "6px" }}>
          EDITOR'S NOTE
        </p>
        <p style={{ color: "#94a3b8", fontSize: "12px", lineHeight: "1.6", fontStyle: "italic" }}>
          "Your discretionary spending on Dining & Leisure is down 12% this month.
          This surplus has been automatically moved to your S&P 500 bucket."
        </p>
      </div>
    </div>
  );
}

export default SpendingComposition;