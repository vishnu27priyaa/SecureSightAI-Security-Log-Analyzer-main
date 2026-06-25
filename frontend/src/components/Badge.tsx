import React from 'react'

interface BadgeProps {
  label: string
  variant?: 'success' | 'warning' | 'danger' | 'info'
  className?: string
}

const Badge = ({ label, variant = 'info', className = '' }: BadgeProps) => {
  const variantStyles = {
    success: 'bg-green-500/20 border-green-500 text-green-300',
    warning: 'bg-yellow-500/20 border-yellow-500 text-yellow-300',
    danger: 'bg-red-500/20 border-red-500 text-red-300',
    info: 'bg-blue-500/20 border-blue-500 text-blue-300'
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${variantStyles[variant]} ${className}`}>
      {label}
    </span>
  )
}

export default Badge
