import React, { useState } from "react";
import AppLayout from "../layouts/AppLayout";
import { auth } from "../firebase";
import api from "../api";

function FoodLog() {
  const [log, setLog] = useState({
    date: new Date().toISOString().split("T")[0],
    breakfast: "",
    lunch: "",
    dinner: "",
    snacks: "",
    sleepHours: "",
    waterIntakeLiters: "",
    exerciseMinutes: ""
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setLog({ ...log, [e.target.name]: e.target.value });

  const saveEntry = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Please login to save data.");
    
    setSaving(true);
    try {
      await api.post("/daily-log", {
        userId: user.uid,
        ...log,
        sleepHours: parseFloat(log.sleepHours) || 0,
        waterIntakeLiters: parseFloat(log.waterIntakeLiters) || 0,
        exerciseMinutes: parseInt(log.exerciseMinutes) || 0
      });
      alert("Daily routine logged to AI Engine successfully!");
      setLog({
        date: new Date().toISOString().split("T")[0],
        breakfast: "", lunch: "", dinner: "", snacks: "",
        sleepHours: "", waterIntakeLiters: "", exerciseMinutes: ""
      });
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
          <div style={{ display: "inline-block", padding: "12px 24px", background: "linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)", borderRadius: "30px", color: "white", fontWeight: "bold", fontSize: "14px", letterSpacing: "1px", marginBottom: "16px" }}>
            MODULE 3
          </div>
          <h1 style={{ fontSize: "32px", fontWeight: "800", color: "#1e293b", margin: "0 0 10px" }}>Daily Routine</h1>
          <p style={{ color: "#64748b", fontSize: "16px", margin: "0 auto" }}>
            Track food intake, hydration, sleep, and exercise. Critical for AI correlation.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div style={{ gridColumn: "span 2" }}>
            <label style={label}>Log Date</label>
            <input type="date" name="date" value={log.date} onChange={handleChange} style={input} />
          </div>

          <div><label style={label}>Breakfast</label><input name="breakfast" value={log.breakfast} onChange={handleChange} placeholder="What did you eat?" style={input} /></div>
          <div><label style={label}>Lunch</label><input name="lunch" value={log.lunch} onChange={handleChange} placeholder="What did you eat?" style={input} /></div>
          <div><label style={label}>Dinner</label><input name="dinner" value={log.dinner} onChange={handleChange} placeholder="What did you eat?" style={input} /></div>
          <div><label style={label}>Snacks</label><input name="snacks" value={log.snacks} onChange={handleChange} placeholder="Any snacks?" style={input} /></div>
          
          <div><label style={label}>Sleep (Hours)</label><input type="number" name="sleepHours" value={log.sleepHours} onChange={handleChange} placeholder="e.g. 7.5" style={input} /></div>
          <div><label style={label}>Water (Liters)</label><input type="number" name="waterIntakeLiters" value={log.waterIntakeLiters} onChange={handleChange} placeholder="e.g. 2.5" style={input} /></div>
          <div style={{ gridColumn: "span 2" }}><label style={label}>Exercise (Minutes)</label><input type="number" name="exerciseMinutes" value={log.exerciseMinutes} onChange={handleChange} placeholder="e.g. 45" style={input} /></div>

          <div style={{ gridColumn: "span 2" }}>
            <button onClick={saveEntry} disabled={saving} style={btn}>
              {saving ? "Transmitting..." : "Log Daily Routine"}
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

const label = { display: "block", margin: "0 0 8px", color: "#475569", fontWeight: "600", fontSize: "14px" };
const input = { width: "100%", padding: "14px 16px", borderRadius: "12px", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "15px", background: "#f8fafc", transition: "border 0.2s" };
const btn = { marginTop: "10px", padding: "16px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg, #1e3a8a 0%, #172554 100%)", color: "white", cursor: "pointer", width: "100%", fontWeight: "bold", fontSize: "16px", boxShadow: "0 10px 20px rgba(0,0,0,0.1)", transition: "transform 0.2s" };

export default FoodLog;