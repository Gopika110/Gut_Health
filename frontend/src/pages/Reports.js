import React from 'react';
import AppLayout from '../layouts/AppLayout';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Gut Health Score',
        data: [65, 68, 75, 72, 80, 85, 82],
        borderColor: '#4a5d23',
        backgroundColor: 'rgba(74, 93, 35, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: { min: 0, max: 100 },
    },
  };

  return (
    <AppLayout>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <TrendingUp size={36} color="var(--primary)" /> Health Progress Reports
            </h1>
            <p style={{ color: '#636e72' }}>Monitor your gut recovery journey with historical data trends.</p>
          </div>
          <div className="glass-card" style={{ padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calendar size={20} color="var(--primary)" />
            <span style={{ fontWeight: '600' }}>Weekly Overview</span>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginBottom: '30px' }}>
          {/* Main Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel" 
            style={{ padding: '30px' }}
          >
            <h3 style={{ marginBottom: '20px' }}>Gut Health Score Trend</h3>
            <div style={{ height: '300px' }}>
              <Line data={data} options={options} />
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div style={{ display: 'grid', gap: '20px' }}>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card" 
              style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <p style={{ color: '#636e72', fontSize: '0.9rem' }}>Avg. Health Score</p>
                <h2 style={{ fontSize: '1.8rem', color: 'var(--primary)' }}>75.4</h2>
              </div>
              <div style={{ color: '#27ae60', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: '700' }}>
                <ArrowUpRight size={20} /> +12%
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card" 
              style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <p style={{ color: '#636e72', fontSize: '0.9rem' }}>Symptom Frequency</p>
                <h2 style={{ fontSize: '1.8rem', color: '#e67e22' }}>Low</h2>
              </div>
              <div style={{ color: '#27ae60', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: '700' }}>
                <ArrowDownRight size={20} /> -40%
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card" 
              style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <p style={{ color: '#636e72', fontSize: '0.9rem' }}>Consistency</p>
                <h2 style={{ fontSize: '1.8rem', color: '#3498db' }}>92%</h2>
              </div>
              <Activity size={24} color="#3498db" />
            </motion.div>
          </div>
        </div>

        {/* AI Insight Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel" 
          style={{ padding: '30px', borderTop: '5px solid var(--accent)' }}
        >
          <h3 style={{ marginBottom: '15px' }}>📈 AI Progress Insight</h3>
          <p style={{ color: '#636e72', lineHeight: '1.6', fontSize: '1.1rem' }}>
            Based on your data from the last 7 days, your gut health score has improved by **12%**. This correlates directly with your removal of **Dairy** and **Gluten** as identified in your analysis. If you maintain this consistency, we expect your score to reach the **Optimal Range (90+)** within two weeks.
          </p>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Reports;
