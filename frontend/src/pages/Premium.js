import React from "react";
import AppLayout from "../layouts/AppLayout";

function Premium() {
  return (
    <AppLayout>
      <h1 style={{ fontSize: 24, marginBottom: 10 }}>Premium</h1>
      <p style={{ color: "#475569", marginBottom: 20 }}>
        Demo upgrade page. Future version la modules lock/unlock + report download add pannalam.
      </p>

      <div style={card}>
        <h3 style={{ marginTop: 0 }}>Unlock Advanced Features</h3>

        <ul style={{ color: "#0f172a", lineHeight: 1.8 }}>
          <li>AI correlation timeline (food ↔ symptoms)</li>
          <li>Weekly diet plan generator</li>
          <li>PDF report download</li>
          <li>Advanced microbiome insights</li>
        </ul>

        <button style={btn} onClick={() => alert("Premium (Demo) - Coming soon")}>
          Upgrade to Premium
        </button>
      </div>
    </AppLayout>
  );
}

const card = {
  background: "white",
  border: "1px solid #e2e8f0",
  borderRadius: 14,
  padding: 18,
  maxWidth: 560,
  boxShadow: "0 10px 30px rgba(2,6,23,0.06)",
};

const btn = {
  marginTop: 12,
  padding: "10px 14px",
  borderRadius: 10,
  border: "none",
  background: "#3b82f6",
  color: "white",
  cursor: "pointer",
  fontWeight: 600,
};

export default Premium;