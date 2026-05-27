'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'
import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

// ============================================
// GlassCard - Card com efeito Glassmorphism
// ============================================
interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  glow?: boolean
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className, hover = true, glow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md',
          hover && 'hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500',
          className
        )}
        {...props}
      >
        {children}
        {glow && (
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                boxShadow: 'inset 0 0 60px rgba(0, 217, 255, 0.05), 0 0 30px rgba(0, 217, 255, 0.03)',
              }}
            />
          </div>
        )}
      </div>
    )
  }
)
GlassCard.displayName = 'GlassCard'

// ============================================
// Motion GlassCard - Com animações Framer Motion
// ============================================
interface MotionGlassCardProps extends HTMLMotionProps<'div'> {
  hover?: boolean
  glow?: boolean
}

export const MotionGlassCard = forwardRef<HTMLDivElement, MotionGlassCardProps>(
  ({ children, className, hover = true, glow = true, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          'group relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md',
          hover && 'hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500',
          className
        )}
        whileHover={{ y: -5 }}
        {...props}
      >
        {children}
        {glow && (
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                boxShadow: 'inset 0 0 60px rgba(0, 217, 255, 0.05), 0 0 30px rgba(0, 217, 255, 0.03)',
              }}
            />
          </div>
        )}
      </motion.div>
    )
  }
)
MotionGlassCard.displayName = 'MotionGlassCard'
