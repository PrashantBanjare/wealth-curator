// src/components/Sidebar.jsx

import React from "react";

const navItems = [
  { icon: "⊞", label: "Dashboard", active: true },
  { icon: "🏦", label: "Accounts" },
  { icon: "↔️", label: "Transactions" },
  { icon: "📊", label: "Budgets" },
  { icon: "💡", label: "Insights" },
];

function Sidebar() {
  return (
    <aside style={{
      width: "220px",
      minHeight: "100vh",
      background: "#0d1526",
      borderRight: "1px solid #1e2d45",
      display: "flex",
      flexDirection: "column",
      padding: "24px 0",
    }}>

      {/* Logo */}
      <div style={{ padding: "0 24px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "32px", height: "32px",
            background: "#2563eb", borderRadius: "8px",
            display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: "16px",
          }}>💰</div>
          <div>
            <p style={{ color: "#f1f5f9", fontWeight: "700", fontSize: "14px", margin: 0 }}>
              Wealth Curator
            </p>
            <p style={{ color: "#64748b", fontSize: "10px", margin: 0 }}>
              PREMIUM TIER
            </p>
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1, padding: "0 12px" }}>
        {navItems.map((item) => (
          <div key={item.label} style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "11px 14px",
            borderRadius: "8px",
            marginBottom: "4px",
            cursor: "pointer",
            background: item.active ? "#1a2e5a" : "transparent",
            color: item.active ? "#2563eb" : "#64748b",
            fontWeight: item.active ? "600" : "400",
            fontSize: "14px",
            transition: "all 0.2s",
          }}>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ padding: "0 24px" }}>
        <div style={{
          background: "#1a2236",
          border: "1px solid #1e2d45",
          borderRadius: "10px",
          padding: "14px",
          marginBottom: "16px",
        }}>
          <p style={{ color: "#64748b", fontSize: "10px", letterSpacing: "1px", marginBottom: "6px" }}>
            PRO ACCESS
          </p>
          <p style={{ color: "#f1f5f9", fontSize: "12px", marginBottom: "10px" }}>
            Unlock AI Strategy Insights
          </p>
          <button style={{
            width: "100%", background: "#2563eb",
            color: "#fff", border: "none",
            borderRadius: "6px", padding: "8px",
            fontSize: "12px", cursor: "pointer",
            fontWeight: "600",
          }}>Upgrade Now</button>
        </div>
        <p style={{ color: "#64748b", fontSize: "13px", cursor: "pointer" }}>⬚ Logout</p>
      </div>

    </aside>
  );
}

export default Sidebar;