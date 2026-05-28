import React, { useState } from "react";
import AppLayout from "../layouts/AppLayout";
import { auth } from "../firebase";
import api from "../api";

function SymptomLog() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [symptom, setSymptom] = useState("Bloating");
  const [severity, setSeverity] = useState(5);
  const [relatedFood, setRelatedFood] = useState("");
  const [saving, setSaving] = useState(false);

  const saveEntry = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Please login to save data.");
    
    setSaving(true);
    try {
      await api.post("/symptoms", {
        userId: user.uid,
        date,
        symptom,
        severity: parseInt(severity),
        relatedFood: relatedFood.trim()
      });
      alert("Symptom logged to AI Engine successfully!");
      setSymptom("Bloating");
      setSeverity(5);
      setRelatedFood("");
    } catch (err) {
      console.error(err);
      alert("Failed to save data. Make sure backend is running.");
    }
    setSaving(false);
  };

  const bgImage = "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?q=80&w=1974&auto=format&fit=crop";

  return (
    <AppLayout bgImage={bgImage}>
      <div style={{
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(16px)",
        borderRadius: "24px",
        padding: "40px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        maxWidth: "800px",
        margin: "0 auto"
      }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ display: "inline-block", padding: "12px 24px", background: "linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)", borderRadius: "30px", color: "#92400e", fontWeight: "bold", fontSize: "14px", letterSpacing: "1px", marginBottom: "16px" }}>
            MODULE 4
          </div>
          <h1 style={{ fontSize: "32px", fontWeight: "800", color: "#1e293b", margin: "0 0 10px" }}>Symptom Tracker</h1>
          <p style={{ color: "#64748b", fontSize: "16px", margin: "0 auto" }}>
            Log physical symptoms to allow the AI to correlate them with your food logs and medical data.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={label}>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={input} />
          </div>

          <div>
            <label style={label}>Symptom Type</label>
            <select value={symptom} onChange={(e) => setSymptom(e.target.value)} style={input}>
              <option>Bloating</option>
              <option>Fatigue</option>
              <option>Acidity / Heartburn</option>
              <option>Headache</option>
              <option>Stomach Pain</option>
              <option>Brain Fog</option>
            </select>
          </div>

          <div>
            <label style={label}>Severity (1-10): {severity}</label>
            <input 
              type="range" min="1" max="10" 
              value={severity} onChange={(e) => setSeverity(e.target.value)} 
              style={{ width: "100%", margin: "10px 0" }} 
            />
            <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: "12px", fontWeight: "bold" }}>
              <span>Mild</span>
              <span>Severe</span>
            </div>
          </div>
          
          <div>
            <label style={label}>Suspected Food Trigger (Optional)</label>
            <input
              value={relatedFood}
              onChange={(e) => setRelatedFood(e.target.value)}
              placeholder="e.g., Milk, Wheat, Coffee"
              style={input}
            />
          </div>

          <button onClick={saveEntry} disabled={saving} style={btn}>
            {saving ? "Transmitting..." : "Log Symptom"}
          </button>
        </div>
      </div>
    </AppLayout>
  );
}

const label = { display: "block", margin: "0 0 8px", color: "#475569", fontWeight: "600", fontSize: "14px" };
const input = { width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "15px", background: "#f8fafc", transition: "border 0.2s" };
const btn = { marginTop: "10px", padding: "16px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, #b45309 0%, #78350f 100%)", color: "white", cursor: "pointer", width: "100%", fontWeight: "bold", fontSize: "16px", boxShadow: "0 10px 20px rgba(0,0,0,0.1)", transition: "transform 0.2s" };

export default SymptomLog;
