import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BrainCircuit, ShieldCheck, Heart, Sparkles, ArrowRight, Zap } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const bgImage = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop";

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "#0a0f0d",
      color: "white",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background Image Layer */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: 0.3,
        zIndex: 0
      }} />

      {/* Animated background glow */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(74, 222, 128, 0.15) 0%, transparent 70%)',
        filter: 'blur(100px)',
        zIndex: 0
      }} />

      {/* Navbar */}
      <nav style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        padding: "30px 60px",
        background: "rgba(10, 15, 13, 0.6)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        position: "relative",
        zIndex: 10
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <BrainCircuit color="#10b981" size={36} />
          <h2 style={{ margin: 0, fontSize: "2rem", color: "white", fontWeight: "800", letterSpacing: "-1px" }}>GutSync AI</h2>
        </div>
        <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
          <button onClick={() => navigate("/login")} style={{ background: "transparent", border: "none", color: "#e2e8f0", fontWeight: "700", cursor: "pointer", fontSize: "1.1rem" }}>SIGN IN</button>
          <button onClick={() => navigate("/dashboard")} style={{
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "white", border: "none", padding: "12px 24px", borderRadius: "30px",
            fontWeight: "bold", cursor: "pointer", boxShadow: "0 10px 20px rgba(16, 185, 129, 0.3)"
          }}>
            LAUNCH ENGINE
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 60px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "1200px", textAlign: "center" }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{ 
              display: "inline-flex", 
              alignItems: "center", 
              gap: "10px", 
              background: "rgba(16, 185, 129, 0.2)", 
              padding: "10px 20px", 
              borderRadius: "50px", 
              color: "#34d399",
              fontWeight: "700",
              fontSize: "0.9rem",
              marginBottom: "40px",
              border: "1px solid rgba(16, 185, 129, 0.3)"
            }}
          >
            <Zap size={16} /> NEXT-GEN NUTRITION AI
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ 
              fontSize: "6rem", 
              marginBottom: "30px", 
              lineHeight: "1", 
              fontWeight: "800",
              letterSpacing: "-3px"
            }}
          >
            Master Your <br /> 
            <span style={{ 
              background: "linear-gradient(to right, #34d399, #10b981)", 
              WebkitBackgroundClip: "text", 
              WebkitTextFillColor: "transparent" 
            }}>Biological Engine.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            style={{ color: "#cbd5e1", fontSize: "1.5rem", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto 60px", fontWeight: "500", textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}
          >
            High-precision tracking for food sensitivities, microbiome RNA, and systemic inflammation. Driven by deep-learning correlation.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ display: "flex", gap: "25px", justifyContent: "center" }}
          >
            <button 
              onClick={() => navigate("/login")} 
              style={{ 
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "white", border: "none", borderRadius: "50px",
                padding: "20px 50px", fontSize: "1.3rem", display: "flex", alignItems: "center", gap: "15px",
                fontWeight: "bold", cursor: "pointer", boxShadow: "0 10px 30px rgba(16, 185, 129, 0.4)"
              }}
            >
              INITIALIZE SYSTEM <ArrowRight size={24} />
            </button>
          </motion.div>

          {/* Features Strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "60px", marginTop: "120px" }}>
            <motion.div whileHover={{ y: -10 }}>
              <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", padding: "30px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
                <ShieldCheck size={40} color="#34d399" style={{ marginBottom: "20px", opacity: 0.9 }} />
                <h4 style={{ fontSize: "1.4rem", marginBottom: "12px", color: "white" }}>Bio-Security</h4>
                <p style={{ color: "#94a3b8", fontSize: "1.1rem", margin: 0 }}>Encrypted correlation of IgG and Microbiome RNA metrics.</p>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -10 }}>
              <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", padding: "30px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
                <BrainCircuit size={40} color="#34d399" style={{ marginBottom: "20px", opacity: 0.9 }} />
                <h4 style={{ fontSize: "1.4rem", marginBottom: "12px", color: "white" }}>Neural Engine</h4>
                <p style={{ color: "#94a3b8", fontSize: "1.1rem", margin: 0 }}>Advanced pattern matching across 500+ food categories.</p>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -10 }}>
              <div style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", padding: "30px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
                <Heart size={40} color="#34d399" style={{ marginBottom: "20px", opacity: 0.9 }} />
                <h4 style={{ fontSize: "1.4rem", marginBottom: "12px", color: "white" }}>Peak Performance</h4>
                <p style={{ color: "#94a3b8", fontSize: "1.1rem", margin: 0 }}>Optimized nutrition protocols for systemic health.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;