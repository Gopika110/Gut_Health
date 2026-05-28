import React, { useState } from "react";
import AppLayout from "../layouts/AppLayout";
import { auth } from "../firebase";
import api from "../api";

function Microbiome() {
  const [bacteria, setBacteria] = useState("");
  const [activity, setActivity] = useState("Moderate");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const saveEntry = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Please login to save data.");
    if (!bacteria.trim()) return alert("Enter bacteria strain name");

    setSaving(true);
    try {
      await api.post("/upload-microbiome", {
        userId: user.uid,
        bacteriaName: bacteria.trim(),
        activityLevel: activity,
        notes: notes.trim()
      });
      alert("Microbiome entry saved to AI Engine successfully!");
      setBacteria("");
      setActivity("Moderate");
      setNotes("");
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
          <div style={{ display: "inline-block", padding: "12px 24px", background: "linear-gradient(135deg, #bbf7d0 0%, #22c55e 100%)", borderRadius: "30px", color: "white", fontWeight: "bold", fontSize: "14px", letterSpacing: "1px", marginBottom: "16px" }}>
            MODULE 2
          </div>
          <h1 style={{ fontSize: "32px", fontWeight: "800", color: "#1e293b", margin: "0 0 10px" }}>Microbiome RNA Analysis</h1>
          <p style={{ color: "#64748b", fontSize: "16px", margin: "0 auto" }}>
            Log RNA sequencing insights. The AI correlates bacteria strains with digestion performance.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={label}>Bacteria Strain</label>
            <input
              value={bacteria}
              onChange={(e) => setBacteria(e.target.value)}
              placeholder="e.g., Lactobacillus, Bifidobacterium"
              style={input}
            />
          </div>

          <div>
            <label style={label}>Activity / Presence Level</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              style={input}
            >
              <option value="Good">Good (Healthy Levels)</option>
              <option value="Moderate">Moderate (Average)</option>
              <option value="Poor">Poor (Low / Unhealthy)</option>
            </select>
          </div>
          
          <div>
            <label style={label}>Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any sequencing notes..."
              style={{...input, height: "100px", resize: "none"}}
            />
          </div>

          <div style={{ padding: "20px", background: "#f8fafc", borderRadius: "12px", border: "2px dashed #cbd5e1", textAlign: "center" }}>
            <label style={{ ...label, marginBottom: "10px", color: "#334155" }}>Or Upload Microbiome Report (PDF/Image)</label>
            <input type="file" accept=".pdf,image/*" style={{ fontSize: "14px", color: "#64748b", cursor: "pointer" }} />
            <p style={{ margin: "5px 0 0", fontSize: "12px", color: "#94a3b8" }}>The AI will extract sequence data automatically (Simulation Mode)</p>
          </div>

          <button onClick={saveEntry} disabled={saving} style={btn}>
            {saving ? "Transmitting to AI..." : "Log Microbiome Data"}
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
  background: "linear-gradient(135deg, #166534 0%, #14532d 100%)", color: "white", 
  cursor: "pointer", width: "100%", fontWeight: "bold", fontSize: "16px", 
  boxShadow: "0 10px 20px rgba(0,0,0,0.1)", transition: "transform 0.2s"
};

export default Microbiome;