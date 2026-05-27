'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  badge: string
  title: string
  description: string
  className?: string
}

export function SectionHeader({ badge, title, description, className }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`text-center mb-16 ${className}`}
    >
      <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
        {badge}
      </span>
      <h2 className="text-3xl md:text-5xl font-bold text-[#FAFAFA] mb-4 text-balance">
        {title}
      </h2>
      <p className="text-[#FFFFFFBF] text-lg max-w-2xl mx-auto">
        {description}
      </p>
    </motion.div>
  )
}

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'outline'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-cyan-500/10 text-cyan-400',
    outline: 'bg-white/5 text-[#FFFFFFBF] border border-white/5',
  }

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

interface IconProps {
  path: string
  className?: string
  strokeWidth?: number
}

export function Icon({ path, className = 'w-6 h-6', strokeWidth = 1.5 }: IconProps) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} d={path} />
    </svg>
  )
}

interface SocialIconProps {
  path: string
  className?: string
}

export function SocialIcon({ path, className = 'w-4 h-4' }: SocialIconProps) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d={path} />
    </svg>
  )
}
