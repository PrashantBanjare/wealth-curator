// src/components/TransactionsList.jsx

import React, { useState, useMemo } from "react";
import useDebounce from "../hooks/useDebounce";

const categoryColors = {
  Subscriptions: { bg: "#1a2e5a", color: "#60a5fa" },
  Income:        { bg: "#064e3b", color: "#10b981" },
  Food:          { bg: "#422006", color: "#f97316" },
  Utilities:     { bg: "#1e1b4b", color: "#818cf8" },
  Shopping:      { bg: "#4a1942", color: "#e879f9" },
};

function CategoryBadge({ category }) {
  const style = categoryColors[category] || { bg: "#1e2d45", color: "#94a3b8" };
  return (
    <span style={{
      background: style.bg,
      color: style.color,
      fontSize: "11px",
      fontWeight: "600",
      padding: "3px 10px",
      borderRadius: "20px",
      letterSpacing: "0.5px",
    }}>
      {category.toUpperCase()}
    </span>
  );
}

function TransactionsList({ transactions }) {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const filtered = useMemo(() => {
    if (!transactions) return [];
    return transactions.filter((t) =>
      t.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      t.category.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [transactions, debouncedSearch]);

  if (!transactions) return null;

  return (
    <div style={{
      background: "#131929",
      border: "1px solid #1e2d45",
      borderRadius: "12px",
      padding: "20px 24px",
    }}>

      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "16px",
      }}>
        <h3 style={{ color: "#f1f5f9", fontSize: "15px", fontWeight: "600" }}>
          Recent Activity
        </h3>
        <div style={{ display: "flex", gap: "8px" }}>
          <button style={{
            background: "transparent",
            border: "1px solid #1e2d45",
            borderRadius: "6px",
            color: "#94a3b8",
            padding: "6px 12px",
            fontSize: "12px",
            cursor: "pointer",
          }}>Export CSV</button>
          <button style={{
            background: "transparent",
            border: "1px solid #1e2d45",
            borderRadius: "6px",
            color: "#94a3b8",
            padding: "6px 12px",
            fontSize: "12px",
            cursor: "pointer",
          }}>Filter</button>
        </div>
      </div>

      {/* Search */}
      <input
        id="search"
        type="text"
        aria-label="Search transactions"
        placeholder="🔍 Search transactions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          background: "#0a0f1e",
          border: "1px solid #1e2d45",
          borderRadius: "8px",
          padding: "10px 14px",
          color: "#f1f5f9",
          fontSize: "13px",
          marginBottom: "16px",
        }}
      />

      {/* Table Header */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        padding: "8px 4px",
        marginBottom: "4px",
        borderBottom: "1px solid #1e2d45",
      }}>
        {["MERCHANT", "CATEGORY", "STATUS", "AMOUNT"].map((h) => (
          <p key={h} style={{
            color: "#64748b", fontSize: "11px",
            fontWeight: "600", letterSpacing: "1px",
          }}>{h}</p>
        ))}
      </div>

      {/* Rows */}
      {filtered.length === 0 ? (
        <p style={{ color: "#64748b", padding: "16px 0", textAlign: "center" }}>
          No transactions found.
        </p>
      ) : (
        filtered.map((t) => (
          <div key={t.id} style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            padding: "14px 4px",
            borderBottom: "1px solid #1e2d45",
            alignItems: "center",
          }}>
            <div>
              <p style={{ color: "#f1f5f9", fontSize: "14px", fontWeight: "500" }}>{t.name}</p>
              <p style={{ color: "#64748b", fontSize: "12px" }}>{t.date}</p>
            </div>
            <CategoryBadge category={t.category} />
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{
                width: "6px", height: "6px", borderRadius: "50%",
                background: t.amount > 0 ? "#10b981" : "#64748b",
                display: "inline-block",
              }} />
              <span style={{
                color: t.amount > 0 ? "#10b981" : "#64748b",
                fontSize: "12px",
              }}>
                {t.amount > 0 ? "CLEARED" : "CLEARED"}
              </span>
            </div>
            <p style={{
              color: t.amount > 0 ? "#10b981" : "#f1f5f9",
              fontWeight: "600", fontSize: "14px",
            }}>
              {t.amount > 0 ? "+" : ""}
              {new Intl.NumberFormat("en-US", {
                style: "currency", currency: "USD",
              }).format(t.amount)}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default TransactionsList;