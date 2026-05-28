import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

function Dashboard() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) navigate("/");
      else setUserEmail(user.email || "User");
    });
    return () => unsubscribe();
  }, [navigate]);

  const cards = [
    { title: "IGG Upload", desc: "Upload food sensitivity reports", path: "/sensitivity", icon: "🩸", color: "linear-gradient(135deg, #fecaca 0%, #ef4444 100%)" },
    { title: "Microbiome", desc: "Analyze gut bacteria health", path: "/microbiome", icon: "🔬", color: "linear-gradient(135deg, #bbf7d0 0%, #22c55e 100%)" },
    { title: "Daily Routine", desc: "Track food, water, and sleep", path: "/foodlog", icon: "🍽️", color: "linear-gradient(135deg, #bfdbfe 0%, #3b82f6 100%)" },
    { title: "Symptoms", desc: "Log bloating, fatigue, etc.", path: "/symptoms", icon: "🤒", color: "linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)" },
    { title: "AI Analysis", desc: "Discover triggers & insights", path: "/ai", icon: "🤖", color: "linear-gradient(135deg, #e9d5ff 0%, #a855f7 100%)" },
    { title: "Diet Plan", desc: "Get AI personalized meals", path: "/diet", icon: "🥗", color: "linear-gradient(135deg, #a7f3d0 0%, #10b981 100%)" },
  ];

  const bgImage = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop";

  return (
    <AppLayout bgImage={bgImage}>
      <div style={{
        background: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(16px)",
        borderRadius: "24px",
        padding: "40px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
        border: "1px solid rgba(255,255,255,1)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px" }}>
          <div>
            <h1 style={{ fontSize: "36px", fontWeight: "800", color: "#1e293b", margin: "0 0 10px" }}>
              Welcome back, <span style={{ color: "#10b981" }}>{userEmail.split('@')[0]}</span> 👋
            </h1>
            <p style={{ fontSize: "16px", color: "#64748b", margin: 0 }}>
              Here's your gut health command center. Select a module to get started.
            </p>
          </div>
          <div style={{ background: "white", padding: "10px 20px", borderRadius: "30px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", fontWeight: "600", color: "#10b981" }}>
            Status: Active
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}>
          {cards.map((card, idx) => (
            <div 
              key={idx} 
              onClick={() => navigate(card.path)}
              style={{
                background: "white",
                borderRadius: "20px",
                padding: "24px",
                cursor: "pointer",
                boxShadow: "0 10px 25px rgba(0,0,0,0.04)",
                border: "1px solid rgba(0,0,0,0.04)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.04)";
              }}
            >
              <div style={{
                width: "60px", height: "60px", borderRadius: "16px", background: card.color,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px",
                marginBottom: "20px", color: "white", boxShadow: "0 8px 16px rgba(0,0,0,0.1)"
              }}>
                {card.icon}
              </div>
              <h3 style={{ margin: "0 0 8px", fontSize: "20px", color: "#1e293b", fontWeight: "700" }}>{card.title}</h3>
              <p style={{ margin: 0, color: "#64748b", fontSize: "15px", lineHeight: "1.5" }}>{card.desc}</p>
              
              <div style={{ position: "absolute", top: "24px", right: "24px", color: "#cbd5e1" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

export default Dashboard;