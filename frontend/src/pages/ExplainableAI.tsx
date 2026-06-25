import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const ExplainableAI = () => {
  const [activeTab, setActiveTab] = useState('feature-importance')
  const [mockFeatureImportance] = useState([
    { feature: 'Flow Bytes/s', importance: 0.28 },
    { feature: 'Connection Count', importance: 0.24 },
    { feature: 'Packet Length Mean', importance: 0.18 },
    { feature: 'Protocol', importance: 0.15 },
    { feature: 'Destination Port', importance: 0.09 },
    { feature: 'Source Port', importance: 0.06 }
  ])

  const [mockExplanations] = useState([
    {
      alert: 'Alert #A-1002: Data Exfiltration',
      reasons: [
        'Flow Bytes/s increased 340% above normal baseline',
        'Connection count exceeded 5-sigma threshold',
        'Unusual traffic pattern: sustained high volume for 2+ hours',
        'Destination IP flagged in threat intelligence',
        'Protocol mismatch: TCP on port typically reserved for HTTPS'
      ]
    },
    {
      alert: 'Alert #A-1001: Suspicious Login',
      reasons: [
        'Packet length statistics indicate compressed/encrypted payload',
        'Source IP from high-risk geographic region',
        'Failed login attempts: 12 in 60 seconds',
        'Deviation from user behavioral profile',
        'Time-based anomaly: login attempt outside business hours'
      ]
    }
  ])

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-cyber-neon font-semibold uppercase">Explainability</p>
        <h1 className="text-4xl font-bold glow-heading">SHAP-Powered AI Explanations</h1>
      </header>

      <div className="card">
        <div className="flex gap-4 mb-6 border-b border-white/10 overflow-x-auto">
          <button
            onClick={() => setActiveTab('feature-importance')}
            className={`px-4 py-2 font-semibold transition whitespace-nowrap ${activeTab === 'feature-importance' ? 'text-cyber-neon border-b-2 border-cyber-neon' : 'text-slate-400'}`}
          >
            Feature Importance
          </button>
          <button
            onClick={() => setActiveTab('summary')}
            className={`px-4 py-2 font-semibold transition whitespace-nowrap ${activeTab === 'summary' ? 'text-cyber-neon border-b-2 border-cyber-neon' : 'text-slate-400'}`}
          >
            SHAP Summary
          </button>
          <button
            onClick={() => setActiveTab('waterfall')}
            className={`px-4 py-2 font-semibold transition whitespace-nowrap ${activeTab === 'waterfall' ? 'text-cyber-neon border-b-2 border-cyber-neon' : 'text-slate-400'}`}
          >
            Prediction Breakdown
          </button>
        </div>

        {activeTab === 'feature-importance' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <p className="text-slate-300">Global model feature importance showing which network characteristics influence threat detection most significantly.</p>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={mockFeatureImportance} layout="vertical">
                <CartesianGrid stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke="rgba(255,255,255,0.5)" />
                <YAxis dataKey="feature" type="category" stroke="rgba(255,255,255,0.5)" width={150} />
                <Tooltip contentStyle={{ background: 'rgba(7,16,33,0.9)', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Bar dataKey="importance" fill="#38bdf8" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        )}

        {activeTab === 'summary' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <p className="text-slate-300">SHAP summary showing the average impact of each feature value on model predictions.</p>
            <div className="space-y-4">
              {mockFeatureImportance.map((item, idx) => (
                <div key={idx} className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold">{item.feature}</p>
                    <p className="text-cyber-neon font-semibold">{(item.importance * 100).toFixed(1)}%</p>
                  </div>
                  <div className="h-2 rounded-full bg-slate-900 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyber-neon to-cyan-400"
                      style={{ width: `${item.importance * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'waterfall' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <p className="text-slate-300">Detailed breakdown of individual threat predictions with human-readable explanations.</p>
            <div className="space-y-6">
              {mockExplanations.map((exp, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 4 }}
                  className="rounded-3xl bg-slate-950/80 p-6 border border-white/10 space-y-4"
                >
                  <h3 className="font-semibold text-cyber-neon">{exp.alert}</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400 font-semibold">Contributing Factors:</p>
                    <ul className="space-y-2">
                      {exp.reasons.map((reason, i) => (
                        <li key={i} className="flex gap-3 text-sm">
                          <span className="text-cyber-neon font-bold">•</span>
                          <span className="text-slate-300">{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">How SHAP Works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
            <h3 className="font-semibold text-cyber-neon mb-2">1. Feature Analysis</h3>
            <p className="text-sm text-slate-300">Compute contribution of each network feature to individual predictions.</p>
          </div>
          <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
            <h3 className="font-semibold text-cyber-neon mb-2">2. Local Explanations</h3>
            <p className="text-sm text-slate-300">Generate waterfall plots showing why a specific threat was detected.</p>
          </div>
          <div className="rounded-3xl bg-slate-950/80 p-5 border border-white/10">
            <h3 className="font-semibold text-cyber-neon mb-2">3. Global Insights</h3>
            <p className="text-sm text-slate-300">Aggregate insights to understand model behavior across all samples.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExplainableAI
