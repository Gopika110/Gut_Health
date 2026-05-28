import React, { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, BrainCircuit, Loader2, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: '#0a0f0d'
    }}>
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: 0.3,
        zIndex: 0
      }} />

      <div style={{
        position: 'absolute',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
        filter: 'blur(100px)',
        zIndex: 0
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel"
        style={{ width: '100%', maxWidth: '480px', padding: '60px', position: 'relative', zIndex: 1 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '45px' }}>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            style={{
              background: 'linear-gradient(135deg, #34d399 0%, #10b981 100%)',
              width: '120px',
              height: '120px',
              borderRadius: '24px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '25px',
              boxShadow: '0 0 30px rgba(74, 222, 128, 0.3)'
            }}
          >
            <BrainCircuit color="#052e16" size={40} />
          </motion.div>
          <h1 style={{ fontSize: '2.8rem', color: 'white', marginBottom: '10px' }}>{isRegister ? 'Join System' : 'System Login'}</h1>
          <p style={{ color: '#cbd5e1', fontWeight: '600', letterSpacing: '1px' }}>AI-POWERED HEALTH ENGINE</p>
        </div>

        {error && (
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '16px', borderRadius: '14px', marginBottom: '25px', fontSize: '0.95rem', border: '1px solid rgba(239, 68, 68, 0.2)', fontWeight: '600' }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleAuth} style={{ display: 'grid', gap: '25px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: '1000', color: '#cbd5e1', fontSize: '0.9rem' }}>EMAIL IDENTITY</label>
            <input
              type="email"
              className="input-field"
              placeholder="operator@system.io"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: '700', color: '#cbd5e1', fontSize: '0.9rem' }}>ACCESS KEY</label>
            <input
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" style={{
            marginTop: '15px', padding: '18px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "white", border: "none", borderRadius: "14px", fontWeight: "bold", cursor: "pointer", boxShadow: "0 10px 20px rgba(16, 185, 129, 0.3)"
          }} disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : (isRegister ? <><UserPlus size={22} /> CREATE ACCOUNT</> : <><LogIn size={22} /> AUTHORIZE</>)}
          </button>
        </form>

        <div style={{ marginTop: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '1.05rem' }}>
          {isRegister ? 'Legacy profile exists?' : "First time operator?"} {' '}
          <span
            onClick={() => setIsRegister(!isRegister)}
            style={{ color: 'var(--primary)', fontWeight: '800', cursor: 'pointer', textDecoration: 'none', borderBottom: '2px solid var(--primary)' }}
          >
            {isRegister ? 'ACCESS LOGIN' : 'CREATE PROFILE'}
          </span>
        </div>

        <div style={{ marginTop: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'rgba(255,255,255,0.2)', fontSize: '0.8rem' }}>
          <ShieldCheck size={14} /> SECURE ENCRYPTED SESSION
        </div>
      </motion.div>
    </div>
  );
};

export default Login;