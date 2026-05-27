// src/components/SpendingChart.jsx

import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell,
} from "recharts";

const data = [
  { name: "Housing",  amount: 2100 },
  { name: "Food",     amount: 680  },
  { name: "Invest",   amount: 1200 },
  { name: "Utility",  amount: 420  },
  { name: "Leisure",  amount: 340  },
];

const colors = ["#2563eb", "#f97316", "#10b981", "#818cf8", "#f59e0b"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "#1a2236",
        border: "1px solid #1e2d45",
        borderRadius: "8px",
        padding: "10px 14px",
      }}>
        <p style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>{label}</p>
        <p style={{ color: "#f1f5f9", fontWeight: "700" }}>
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

function SpendingChart() {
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
          Spending Breakdown
        </h3>
        <div style={{ display: "flex", gap: "8px" }}>
          {["1M", "3M", "1Y", "ALL"].map((t) => (
            <button key={t} style={{
              background: t === "1M" ? "#2563eb" : "transparent",
              border: "1px solid #1e2d45",
              borderRadius: "6px",
              color: t === "1M" ? "#fff" : "#64748b",
              padding: "4px 10px",
              fontSize: "11px",
              cursor: "pointer",
            }}>{t}</button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barSize={32}>
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Stats Row */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "16px",
        paddingTop: "16px",
        borderTop: "1px solid #1e2d45",
      }}>
        <div>
          <p style={{ color: "#64748b", fontSize: "11px", letterSpacing: "1px" }}>HIGHEST</p>
          <p style={{ color: "#2563eb", fontWeight: "700", fontSize: "14px" }}>INVESTING</p>
        </div>
        <div>
          <p style={{ color: "#64748b", fontSize: "11px", letterSpacing: "1px" }}>AVERAGE</p>
          <p style={{ color: "#f1f5f9", fontWeight: "700", fontSize: "14px" }}>$240.00/wk</p>
        </div>
      </div>
    </div>
  );
}

export default SpendingChart;