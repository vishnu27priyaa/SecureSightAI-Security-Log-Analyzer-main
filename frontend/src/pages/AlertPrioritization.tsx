import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getAlerts, getDashboardStats } from '../api'
import { buildStatsFromDataset } from './Dashboard'
import type { DashboardStats, UploadedDataset } from '../types'

const fallbackAlertDistribution = {
  Low: 38,
  Medium: 54,
  High: 8
}

type AlertPrioritizationProps = {
  uploadedDataset?: UploadedDataset | null
}

const buildAlertsFromDistribution = (distribution: Record<string, number>) => [
  {
    alert_id: 'A-UP-001',
    event_type: 'High Priority Events',
    risk_score: 88,
    priority: 'High',
    status: `${distribution.High || 0} critical alerts`
  },
  {
    alert_id: 'A-UP-002',
    event_type: 'Medium Priority Events',
    risk_score: 58,
    priority: 'Medium',
    status: `${distribution.Medium || 0} alerts need review`
  },
  {
    alert_id: 'A-UP-003',
    event_type: 'Low Priority Events',
    risk_score: 24,
    priority: 'Low',
    status: `${distribution.Low || 0} alerts under monitoring`
  }
]

const AlertPrioritization = ({ uploadedDataset }: AlertPrioritizationProps) => {
  const [alerts, setAlerts] = useState<any[]>([])
  const [alertDistribution, setAlertDistribution] = useState<Record<string, number>>(fallbackAlertDistribution)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (uploadedDataset) {
      const uploadedStats = buildStatsFromDataset(uploadedDataset)
      setAlertDistribution(uploadedStats.alert_severity_distribution)
      setAlerts(buildAlertsFromDistribution(uploadedStats.alert_severity_distribution))
      setLoading(false)
      return
    }

    Promise.allSettled([getAlerts(), getDashboardStats()]).then(([alertsResult, statsResult]) => {
      if (alertsResult.status === 'fulfilled') {
        setAlerts(alertsResult.value)
      }

      if (statsResult.status === 'fulfilled') {
        const stats = statsResult.value as DashboardStats
        setAlertDistribution(stats.alert_severity_distribution || fallbackAlertDistribution)
      }
    }).catch(err => {
      console.error('Failed to fetch alert center data:', err)
    }).finally(() => {
      setLoading(false)
    })
  }, [uploadedDataset])

  const lowAlerts = alertDistribution.Low || 0
  const mediumAlerts = alertDistribution.Medium || 0
  const highAlerts = alertDistribution.High || 0
  const totalAlerts = lowAlerts + mediumAlerts + highAlerts

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'border-red-500 bg-red-500/10'
      case 'Medium': return 'border-yellow-500 bg-yellow-500/10'
      case 'Low': return 'border-green-500 bg-green-500/10'
      default: return 'border-slate-500 bg-slate-500/10'
    }
  }

  const getRiskScoreColor = (score: number) => {
    if (score >= 71) return 'text-red-400'
    if (score >= 31) return 'text-yellow-400'
    return 'text-green-400'
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'Critical': return 'bg-red-500/20'
      case 'Investigate': return 'bg-yellow-500/20'
      case 'Monitor': return 'bg-blue-500/20'
      default: return 'bg-slate-500/20'
    }
  }

  if (loading) return <div className="text-center py-12">Loading alerts...</div>

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-cyber-neon font-semibold uppercase">Alert Center</p>
        <h1 className="text-4xl font-bold glow-heading">Prioritized Security Alerts</h1>
        {uploadedDataset && (
          <p className="text-sm text-cyber-neon">
            Alert priority is based on the latest uploaded dataset: {uploadedDataset.result.filename}.
          </p>
        )}
      </header>

      <div className="grid gap-4 md:grid-cols-4">
        <motion.div whileHover={{ y: -2 }} className="card">
          <p className="text-slate-400 text-sm">Total Alerts</p>
          <p className="text-3xl font-bold text-cyber-neon mt-2">{totalAlerts}</p>
          <p className="text-xs text-slate-500 mt-2">From dashboard severity chart</p>
        </motion.div>
        <motion.div whileHover={{ y: -2 }} className="card">
          <p className="text-slate-400 text-sm">High Priority</p>
          <p className="text-3xl font-bold text-red-400 mt-2">{highAlerts}</p>
        </motion.div>
        <motion.div whileHover={{ y: -2 }} className="card">
          <p className="text-slate-400 text-sm">Medium Priority</p>
          <p className="text-3xl font-bold text-yellow-400 mt-2">{mediumAlerts}</p>
        </motion.div>
        <motion.div whileHover={{ y: -2 }} className="card">
          <p className="text-slate-400 text-sm">Low Priority</p>
          <p className="text-3xl font-bold text-green-400 mt-2">{lowAlerts}</p>
        </motion.div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Risk Scoring Formula</h2>
        <div className="rounded-3xl bg-slate-950/80 p-6 border border-white/10 font-mono text-sm space-y-2">
          <p><span className="text-cyan-400">Risk Score</span> = <span className="text-yellow-400">0.5</span> × Attack Probability</p>
          <p className="ml-28">+ <span className="text-yellow-400">0.3</span> × Anomaly Score</p>
          <p className="ml-28">+ <span className="text-yellow-400">0.2</span> × Severity Weight</p>
          <p className="mt-4 text-slate-400">Categories:</p>
          <p><span className="text-green-400">Low</span> (0–30) | <span className="text-yellow-400">Medium</span> (31–70) | <span className="text-red-400">High</span> (71–100)</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-6">Active Alerts</h2>
        <div className="space-y-3 overflow-y-auto max-h-96">
          {alerts.map((alert, idx) => (
            <motion.div
              key={idx}
              whileHover={{ x: 4 }}
              className={`rounded-3xl border-2 p-5 ${getPriorityColor(alert.priority)}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                <div>
                  <p className="text-xs text-slate-400">Alert ID</p>
                  <p className="font-mono font-semibold text-sm mt-1">{alert.alert_id}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Event Type</p>
                  <p className="text-sm mt-1">{alert.event_type}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Risk Score</p>
                  <p className={`font-bold text-lg mt-1 ${getRiskScoreColor(alert.risk_score)}`}>{alert.risk_score}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Priority</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusBg(alert.priority)}`}>
                    {alert.priority}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusBg(alert.status)}`}>
                    {alert.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AlertPrioritization
