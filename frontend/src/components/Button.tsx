import React from 'react'
import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const Button = ({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  className = ''
}: ButtonProps) => {
  const baseStyles = 'font-semibold rounded-full transition disabled:opacity-50'
  
  const variantStyles = {
    primary: 'bg-cyber-neon text-slate-900 hover:bg-cyan-400',
    secondary: 'border border-slate-500 text-slate-200 hover:border-cyber-neon',
    danger: 'bg-red-500 text-white hover:bg-red-600'
  }
  
  const sizeStyles = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </motion.button>
  )
}

export default Button
