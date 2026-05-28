import React, { useState, useEffect } from "react";
import AppLayout from "../layouts/AppLayout";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import api from "../api";

function AIAnalysis() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const res = await api.get(`/analyze/${user.uid}`);
          setData(res.data);
        } catch (error) {
          console.error("Error fetching analysis", error);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const bgImage = "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=1974&auto=format&fit=crop";

  return (
    <AppLayout bgImage={bgImage}>
      <div style={{
        background: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(16px)",
        borderRadius: "24px",
        padding: "40px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ display: "inline-block", padding: "12px 24px", background: "linear-gradient(135deg, #e9d5ff 0%, #a855f7 100%)", borderRadius: "30px", color: "white", fontWeight: "bold", fontSize: "14px", letterSpacing: "1px", marginBottom: "16px" }}>
            AI-POWERED INSIGHTS
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: "800", color: "#1e293b", margin: "0 0 10px" }}>Gut Health Analysis</h1>
          <p style={{ color: "#64748b", fontSize: "16px", maxWidth: "600px", margin: "0 auto" }}>
            Our AI engine correlates your IGG tests, microbiome composition, and daily symptoms to give you precise, actionable health intelligence.
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#64748b", fontWeight: "600" }}>
            <div style={{ fontSize: "40px", animation: "spin 2s linear infinite", marginBottom: "20px" }}>⚙️</div>
            Processing your biomedical data...
          </div>
        ) : !data ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#ef4444", fontWeight: "600" }}>
            Failed to load analysis. Please ensure the backend is running.
          </div>
        ) : (
          <>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "40px" }}>
              <div style={{
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                padding: "30px 50px",
                borderRadius: "24px",
                color: "white",
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(16, 185, 129, 0.3)"
              }}>
                <div style={{ fontSize: "16px", opacity: 0.9, textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px" }}>Gut Health Score</div>
                <div style={{ fontSize: "64px", fontWeight: "900", lineHeight: "1" }}>{data.gutHealthScore}<span style={{fontSize:"24px", opacity:0.7}}>/100</span></div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", marginBottom: "40px" }}>
              <div style={cardStyle("#ef4444", "🚨", "Avoid / Triggers")}>
                <ul style={listStyle}>
                  {data.triggerFoods.length > 0 ? data.triggerFoods.map((f, i) => <li key={i}>{f}</li>) : <li style={{color:"#94a3b8"}}>None identified</li>}
                </ul>
              </div>

              <div style={cardStyle("#22c55e", "✅", "Safe Foods")}>
                <ul style={listStyle}>
                  {data.safeFoods.length > 0 ? data.safeFoods.map((f, i) => <li key={i}>{f}</li>) : <li style={{color:"#94a3b8"}}>None identified</li>}
                </ul>
              </div>
            </div>

            <div style={{ background: "white", borderRadius: "20px", padding: "30px", border: "1px solid #e2e8f0", boxShadow: "0 10px 25px rgba(0,0,0,0.03)" }}>
              <h2 style={{ fontSize: "22px", color: "#1e293b", margin: "0 0 20px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span>💡</span> AI Recommendations
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                {data.recommendations.map((rec, idx) => (
                  <div key={idx} style={{ padding: "16px 20px", background: "#f8fafc", borderRadius: "12px", borderLeft: "4px solid #8b5cf6", color: "#334155", fontSize: "15px", lineHeight: "1.6" }}>
                    {rec}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}

const cardStyle = (color, icon, title) => ({
  background: "white",
  borderRadius: "20px",
  padding: "30px",
  borderTop: `5px solid ${color}`,
  boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
});

const listStyle = {
  paddingLeft: "20px", margin: 0, color: "#334155", fontSize: "16px", lineHeight: "1.8", textTransform: "capitalize", fontWeight: "500"
};

export default AIAnalysis;