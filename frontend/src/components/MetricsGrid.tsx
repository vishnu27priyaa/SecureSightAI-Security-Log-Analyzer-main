import React from 'react'
import { motion } from 'framer-motion'

interface MetricsGridProps {
  metrics: Array<{
    label: string
    value: string | number
    icon?: string
    color?: 'cyan' | 'red' | 'yellow' | 'green'
  }>
  columns?: number
}

const MetricsGrid = ({ metrics, columns = 3 }: MetricsGridProps) => {
  const colorClasses = {
    cyan: 'text-cyber-neon',
    red: 'text-red-400',
    yellow: 'text-yellow-400',
    green: 'text-green-400'
  }

  return (
    <div className={`grid gap-4 md:grid-cols-2 lg:grid-cols-${columns}`}>
      {metrics.map((metric, idx) => (
        <motion.div
          key={idx}
          whileHover={{ y: -2 }}
          className="rounded-3xl bg-slate-950/80 p-5 border border-white/10"
        >
          <p className="text-slate-400 text-sm capitalize">{metric.label}</p>
          <p className={`text-3xl font-semibold mt-2 ${colorClasses[metric.color || 'cyan']}`}>
            {metric.value}
          </p>
          {metric.icon && <span className="mt-3 text-2xl">{metric.icon}</span>}
        </motion.div>
      ))}
    </div>
  )
}

export default MetricsGrid
