import React from 'react'
import { motion } from 'framer-motion'

interface PageHeaderProps {
  title: string
  subtitle: string
  icon?: string
}

const PageHeader = ({ title, subtitle, icon }: PageHeaderProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-2 mb-8"
    >
      <div className="flex items-center gap-3">
        {icon && <span className="text-3xl">{icon}</span>}
        <p className="text-cyber-neon font-semibold uppercase tracking-widest">{subtitle}</p>
      </div>
      <h1 className="text-4xl font-bold glow-heading">{title}</h1>
    </motion.header>
  )
}

export default PageHeader
