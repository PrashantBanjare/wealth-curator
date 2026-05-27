import React from "react";
import useFetch from "../hooks/useFetch";
import { summary, transactions, insights, alerts } from "../data/mockData";
import Sidebar from "../components/Sidebar";
import SummaryCards from "../components/SummaryCards";
import TransactionsList from "../components/TransactionsList";
import AIInsights from "../components/AIInsights";
import Alerts from "../components/Alerts";
import SpendingComposition from "../components/SpendingComposition";
import SpendingChart from "../components/SpendingChart";


function fakeFetch(data, delay = 800) {
  return () => new Promise((resolve) => setTimeout(() => resolve(data), delay));
}

function Dashboard() {
  const { data: summaryData, loading: summaryLoading } = useFetch(fakeFetch(summary));
  const { data: txData,      loading: txLoading      } = useFetch(fakeFetch(transactions));
  const { data: insightData, loading: insightLoading } = useFetch(fakeFetch(insights));
  const { data: alertData,   loading: alertLoading   } = useFetch(fakeFetch(alerts));

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0a0f1e" }}>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main style={{ flex: 1, padding: "32px", overflowY: "auto" }}>

        {/* Top Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
        }}>
          <input
            placeholder="🔍 Search portfolio or markets..."
            style={{
              background: "#131929",
              border: "1px solid #1e2d45",
              borderRadius: "8px",
              padding: "10px 16px",
              color: "#f1f5f9",
              width: "300px",
              fontSize: "14px",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ color: "#64748b", fontSize: "20px" }}>🔔</span>
            <div style={{
              width: "38px", height: "38px", borderRadius: "50%",
              background: "#2563eb", color: "#fff",
              display: "flex", alignItems: "center",
              justifyContent: "center", fontWeight: "700", fontSize: "14px",
            }}>JD</div>
          </div>
        </div>

        {/* Summary Cards */}
        {summaryLoading
          ? <p style={{ color: "#64748b" }}>Loading...</p>
          : <SummaryCards summary={summaryData} />}

        {/* Two column layout */}
        <div style={{ display: "flex", gap: "24px", marginTop: "24px" }}>

          {/* Left Column */}
          <div style={{ flex: 2 }}>

            {/* AI Strategy Card */}
            <div style={{
              background: "#2563eb",
              borderRadius: "16px",
              padding: "28px",
              marginBottom: "24px",
            }}>
              <p style={{ fontSize: "11px", letterSpacing: "2px", opacity: 0.7, marginBottom: "12px" }}>
                PRO STRATEGY INSIGHT
              </p>
              <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "12px", lineHeight: 1.4 }}>
                Optimizing your portfolio for the upcoming Q3 market shift.
              </h2>
              <p style={{ fontSize: "13px", opacity: 0.8, marginBottom: "20px", lineHeight: 1.6 }}>
                Our AI analyzed your current allocation and identified 3 key rebalancing opportunities to increase yield by 2.4%.
              </p>
              <div style={{ display: "flex", gap: "12px" }}>
                <button style={{
                  background: "#fff", color: "#2563eb",
                  border: "none", borderRadius: "8px",
                  padding: "10px 20px", fontWeight: "600",
                  cursor: "pointer", fontSize: "14px",
                }}>Execute Strategy</button>
                <button style={{
                  background: "transparent", color: "#fff",
                  border: "1px solid rgba(255,255,255,0.4)",
                  borderRadius: "8px", padding: "10px 20px",
                  fontWeight: "600", cursor: "pointer", fontSize: "14px",
                }}>Review Audit</button>
              </div>
            </div>

            <SpendingComposition />
            <SpendingChart />
            {/* Transactions */}
            {txLoading
              ? <p style={{ color: "#64748b" }}>Loading transactions...</p>
              : <TransactionsList transactions={txData} />}
          </div>

          {/* Right Column */}
          <div style={{ flex: 1 }}>
            {alertLoading
              ? <p style={{ color: "#64748b" }}>Loading...</p>
              : <Alerts alerts={alertData} />}

            {insightLoading
              ? <p style={{ color: "#64748b" }}>Loading...</p>
              : <AIInsights insights={insightData} />}
          </div>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;