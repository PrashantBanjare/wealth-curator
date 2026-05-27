// src/components/Alerts.jsx

import React, { useState } from "react";

function AlertItem({ alert, onDismiss }) {
  const colors = {
    high:   { border: "#ef4444", icon: "🚨", label: "URGENT" },
    medium: { border: "#f59e0b", icon: "⚠️", label: "WARNING" },
    low:    { border: "#2563eb", icon: "ℹ️", label: "INFO" },
  };

  const style = colors[alert.severity] || colors.low;

  return (
    <div style={{
      background: "#131929",
      border: "1px solid #1e2d45",
      borderLeft: `3px solid ${style.border}`,
      borderRadius: "10px",
      padding: "14px 16px",
      marginBottom: "10px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
    }}>
      <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
        <span style={{ fontSize: "16px" }}>{style.icon}</span>
        <div>
          <p style={{
            color: style.border,
            fontSize: "10px",
            letterSpacing: "1px",
            fontWeight: "600",
            marginBottom: "4px",
          }}>
            {style.label}
          </p>
          <p style={{ color: "#94a3b8", fontSize: "13px", lineHeight: "1.5" }}>
            {alert.message}
          </p>
        </div>
      </div>
      <button
        onClick={() => onDismiss(alert.id)}
        aria-label="Dismiss alert"
        style={{
          background: "transparent",
          border: "none",
          color: "#64748b",
          cursor: "pointer",
          fontSize: "16px",
          padding: "0 4px",
        }}
      >✕</button>
    </div>
  );
}

function Alerts({ alerts }) {
  const [visible, setVisible] = useState(alerts || []);

  function dismiss(id) {
    setVisible((prev) => prev.filter((a) => a.id !== id));
  }

  if (visible.length === 0) return null;

  return (
    <div style={{ marginBottom: "24px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "14px",
      }}>
        <h3 style={{ color: "#f1f5f9", fontSize: "15px", fontWeight: "600" }}>
          Active Alerts
        </h3>
        <span style={{ color: "#2563eb", fontSize: "12px", cursor: "pointer" }}>
          View History
        </span>
      </div>
      {visible.map((alert) => (
        <AlertItem key={alert.id} alert={alert} onDismiss={dismiss} />
      ))}
    </div>
  );
}

export default Alerts;