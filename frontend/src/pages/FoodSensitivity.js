import React, { useState } from "react";
import AppLayout from "../layouts/AppLayout";
import { auth } from "../firebase";
import api from "../api";

function FoodSensitivity() {
  const [food, setFood] = useState("");
  const [iggLevel, setIggLevel] = useState("Low");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const saveEntry = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Please login to save data.");
    if (!food.trim()) return alert("Enter food name");

    setSaving(true);
    try {
      await api.post("/upload-igg", {
        userId: user.uid,
        foodName: food.trim(),
        iggLevel,
        notes: notes.trim()
      });
      alert("IgG entry saved to AI Engine successfully!");
      setFood("");
      setIggLevel("Low");
      setNotes("");
    } catch (err) {
      console.error(err);
      alert("Failed to save data. Make sure backend is running.");
    }
    setSaving(false);
  };

  const bgImage = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop";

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
          <div style={{ display: "inline-block", padding: "12px 24px", background: "linear-gradient(135deg, #fecaca 0%, #ef4444 100%)", borderRadius: "30px", color: "white", fontWeight: "bold", fontSize: "14px", letterSpacing: "1px", marginBottom: "16px" }}>
            MODULE 1
          </div>
          <h1 style={{ fontSize: "32px", fontWeight: "800", color: "#1e293b", margin: "0 0 10px" }}>IGG Food Sensitivity</h1>
          <p style={{ color: "#64748b", fontSize: "16px", margin: "0 auto" }}>
            Input your clinical IGG food sensitivity report results. This data feeds directly into your AI analysis engine.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={label}>Food Name</label>
            <input
              value={food}
              onChange={(e) => setFood(e.target.value)}
              placeholder="e.g., Dairy, Gluten, Almonds"
              style={input}
            />
          </div>

          <div>
            <label style={label}>Reactivity Level</label>
            <select
              value={iggLevel}
              onChange={(e) => setIggLevel(e.target.value)}
              style={input}
            >
              <option value="Low">Low (Safe)</option>
              <option value="Medium">Medium (Limit)</option>
              <option value="High">High (Avoid / Trigger)</option>
            </select>
          </div>
          
          <div>
            <label style={label}>Clinical Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any context from the doctor..."
              style={{...input, height: "100px", resize: "none"}}
            />
          </div>

          <div style={{ padding: "20px", background: "#f8fafc", borderRadius: "12px", border: "2px dashed #cbd5e1", textAlign: "center" }}>
            <label style={{ ...label, marginBottom: "10px", color: "#334155" }}>Or Upload Clinical Report (PDF/Image)</label>
            <input type="file" accept=".pdf,image/*" style={{ fontSize: "14px", color: "#64748b", cursor: "pointer" }} />
            <p style={{ margin: "5px 0 0", fontSize: "12px", color: "#94a3b8" }}>The AI will extract data automatically (Simulation Mode)</p>
          </div>

          <button onClick={saveEntry} disabled={saving} style={btn}>
            {saving ? "Transmitting to AI..." : "Save to Health Profile"}
          </button>
        </div>
      </div>
    </AppLayout>
  );
}

const label = { display: "block", margin: "0 0 8px", color: "#475569", fontWeight: "600", fontSize: "14px" };
const input = {
  width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #cbd5e1", 
  outline: "none", boxSizing: "border-box", fontSize: "15px", background: "#f8fafc",
  transition: "border 0.2s"
};
const btn = {
  marginTop: "10px", padding: "16px", borderRadius: "12px", border: "none", 
  background: "linear-gradient(135deg, #0f172a 0%, #334155 100%)", color: "white", 
  cursor: "pointer", width: "100%", fontWeight: "bold", fontSize: "16px", 
  boxShadow: "0 10px 20px rgba(0,0,0,0.1)", transition: "transform 0.2s"
};

export default FoodSensitivity;