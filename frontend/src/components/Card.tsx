import React from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

const Card = ({ children, className = '', hover = true, onClick }: CardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      onClick={onClick}
      className={`rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-glass p-6 ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default Card
