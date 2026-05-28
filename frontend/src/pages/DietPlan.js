import React, { useState, useEffect } from "react";
import AppLayout from "../layouts/AppLayout";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import api from "../api";

function DietPlan() {
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const res = await api.get(`/diet-plan/${user.uid}`);
          setPlan(res.data);
        } catch (error) {
          console.error("Error fetching diet plan", error);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const bgImage = "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=2070&auto=format&fit=crop";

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
          <div style={{ display: "inline-block", padding: "12px 24px", background: "linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)", borderRadius: "30px", color: "white", fontWeight: "bold", fontSize: "14px", letterSpacing: "1px", marginBottom: "16px" }}>
            NUTRITION INTELLIGENCE
          </div>
          <h1 style={{ fontSize: "36px", fontWeight: "800", color: "#1e293b", margin: "0 0 10px" }}>Personalized Diet Plan</h1>
          <p style={{ color: "#64748b", fontSize: "16px", maxWidth: "600px", margin: "0 auto" }}>
            AI-generated meals customized exactly to your microbiome profile, avoiding identified triggers to reduce inflammation and optimize digestion.
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#64748b", fontWeight: "600" }}>
            <div style={{ fontSize: "40px", animation: "spin 2s linear infinite", marginBottom: "20px" }}>🍳</div>
            Crafting your perfect meal plan...
          </div>
        ) : !plan ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#ef4444", fontWeight: "600" }}>
            Failed to load diet plan. Ensure the backend is running.
          </div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
              {mealCard("linear-gradient(135deg, #fef08a 0%, #eab308 100%)", "🌅", "Breakfast", plan.breakfast)}
              {mealCard("linear-gradient(135deg, #fed7aa 0%, #f97316 100%)", "☀️", "Lunch", plan.lunch)}
              {mealCard("linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)", "🌙", "Dinner", plan.dinner)}
              {mealCard("linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)", "🍎", "Snacks", plan.snacks)}

            </div>

            {plan.avoid.length > 0 && (
              <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "16px", padding: "20px", display: "flex", gap: "15px", alignItems: "flex-start" }}>
                <div style={{ fontSize: "24px" }}>⚠️</div>
                <div>
                  <h4 style={{ margin: "0 0 5px", color: "#b91c1c", fontSize: "16px" }}>Crucial Reminders</h4>
                  <p style={{ margin: 0, color: "#991b1b", fontSize: "14px", lineHeight: "1.5" }}>
                    Your meals have automatically been adjusted to avoid your identified triggers: <strong style={{textTransform:"capitalize"}}>{plan.avoid.join(", ")}</strong>. Please ensure any condiments or side dishes also respect these restrictions.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
}

const mealCard = (bg, icon, title, text) => (
  <div style={{
    background: "white",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
    border: "1px solid rgba(0,0,0,0.04)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    transition: "transform 0.3s",
  }}
  onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
  onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
  >
    <div style={{
      width: "70px", height: "70px", borderRadius: "50%", background: bg,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px",
      marginBottom: "20px", boxShadow: "0 8px 16px rgba(0,0,0,0.1)"
    }}>
      {icon}
    </div>
    <h2 style={{ fontSize: "20px", color: "#1e293b", margin: "0 0 12px", fontWeight: "700" }}>{title}</h2>
    <p style={{ fontSize: "16px", color: "#475569", margin: 0, lineHeight: 1.6, fontWeight: "500" }}>{text}</p>
  </div>
);

export default DietPlan;