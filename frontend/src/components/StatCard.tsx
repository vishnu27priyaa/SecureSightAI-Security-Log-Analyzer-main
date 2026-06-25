import React from 'react'
import { motion } from 'framer-motion'

interface StatProps {
  label: string
  value: string | number
  icon?: string
  color?: 'cyan' | 'red' | 'yellow' | 'green'
  trend?: number
}

const StatCard = ({ label, value, icon, color = 'cyan', trend }: StatProps) => {
  const colorClasses = {
    cyan: 'text-cyber-neon',
    red: 'text-red-400',
    yellow: 'text-yellow-400',
    green: 'text-green-400'
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm uppercase tracking-widest">{label}</p>
          <p className={`mt-4 text-4xl font-bold ${colorClasses[color]}`}>{value}</p>
          {trend !== undefined && (
            <p className={`mt-2 text-sm ${trend >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </p>
          )}
        </div>
        {icon && <span className="text-4xl">{icon}</span>}
      </div>
    </motion.div>
  )
}

export default StatCard
