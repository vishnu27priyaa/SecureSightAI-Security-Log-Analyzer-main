import React from 'react'
import { motion } from 'framer-motion'

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  onClose?: () => void
}

const Alert = ({ type, title, message, onClose }: AlertProps) => {
  const typeStyles = {
    success: 'bg-green-500/10 border-green-500 text-green-300',
    error: 'bg-red-500/10 border-red-500 text-red-300',
    warning: 'bg-yellow-500/10 border-yellow-500 text-yellow-300',
    info: 'bg-blue-500/10 border-blue-500 text-blue-300'
  }

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`rounded-3xl border-2 p-4 ${typeStyles[type]}`}
    >
      <div className="flex items-start gap-4">
        <span className="text-2xl mt-1">{icons[type]}</span>
        <div className="flex-1">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm mt-1 opacity-90">{message}</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-xl hover:opacity-70 transition">
            ✕
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default Alert
