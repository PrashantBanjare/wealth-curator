import React, { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./pages/Dashboard"));

function App() {
  return (
    <Suspense fallback={<p style={{ padding: "32px" }}>Loading dashboard...</p>}>
      <Dashboard />
    </Suspense>
  );
}

export default App;