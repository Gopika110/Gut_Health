import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { auth } from "../firebase";

function AppLayout({ children, bgImage }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    auth.signOut();
    navigate("/");
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/sensitivity", label: "IGG Upload", icon: "🩸" },
    { path: "/microbiome", label: "Microbiome", icon: "🔬" },
    { path: "/foodlog", label: "Daily Routine", icon: "🍽️" },
    { path: "/symptoms", label: "Symptoms", icon: "🤒" },
    { path: "/ai", label: "AI Analysis", icon: "🤖" },
    { path: "/diet", label: "Diet Plan", icon: "🥗" },
  ];

  const defaultBg = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop";
  const bg = bgImage || defaultBg;

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter', sans-serif", background: "#f8fafc" }}>
      {/* Sidebar */}
      <div style={{
        width: "280px",
        background: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(255, 255, 255, 0.5)",
        display: "flex",
        flexDirection: "column",
        boxShadow: "4px 0 24px rgba(0,0,0,0.02)",
        zIndex: 10
      }}>
        <div style={{ padding: "30px", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "800", color: "#1e293b", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "28px" }}>🌱</span> GutSync AI
          </h2>
          <p style={{ margin: "5px 0 0", fontSize: "12px", color: "#64748b", fontWeight: "500" }}>Precision Health System</p>
        </div>

        <div style={{ flex: 1, padding: "20px 15px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  padding: "14px 20px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  background: isActive ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" : "transparent",
                  color: isActive ? "white" : "#475569",
                  fontWeight: isActive ? "600" : "500",
                  transition: "all 0.3s ease",
                  boxShadow: isActive ? "0 4px 12px rgba(16, 185, 129, 0.3)" : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.background = "rgba(0,0,0,0.03)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.background = "transparent";
                }}
              >
                <span style={{ fontSize: "18px" }}>{item.icon}</span>
                {item.label}
              </div>
            );
          })}
        </div>

        <div style={{ padding: "20px", borderTop: "1px solid rgba(0,0,0,0.05)" }}>
          <button 
            onClick={handleLogout}
            style={{
              width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #e2e8f0",
              background: "white", color: "#ef4444", fontWeight: "600", cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{
        flex: 1,
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Background Image Layer */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.15,
          zIndex: 0
        }} />
        
        {/* Content Layer */}
        <div style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          overflowY: "auto",
          padding: "50px 60px",
        }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppLayout;