'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  className?: string
  markClassName?: string
}

export function BrandLogo({ className, markClassName }: BrandLogoProps) {
  return (
    <motion.a
      href="#topo"
      className={cn('flex items-center gap-2 group', className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label="Novality — início"
    >
      <div
        className={cn(
          'flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-cyan-400 to-cyan-600',
          markClassName,
        )}
      >
        <span className="text-sm font-bold text-[#0B0C10]">N</span>
      </div>
      <span className="text-lg font-semibold tracking-tight text-[#FAFAFA]">Novality</span>
    </motion.a>
  )
}
