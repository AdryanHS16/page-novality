'use client'

import { motion } from 'framer-motion'
import { HERO_CONTENT, HERO_STATS } from '@/lib/constants'
import type { HeroStat } from '@/lib/types'
import { AnimatedButton, ArrowIcon, ChevronDownIcon } from '@/components/ui/animated-button'

// ============================================
// Background Effects
// ============================================
function HeroBackground() {
  return (
    <>
      {/* Gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-400/5 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-cyan-500/5 to-transparent blur-[80px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
    </>
  )
}

// ============================================
// Hero Badge
// ============================================
function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-sm mb-8"
    >
      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
      <span className="text-[#FFFFFFBF] text-sm">{HERO_CONTENT.badge}</span>
    </motion.div>
  )
}

// ============================================
// Hero Title
// ============================================
function HeroTitle() {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#FAFAFA] leading-tight mb-6 text-balance"
    >
      {HERO_CONTENT.titlePrefix}{' '}
      <span className="relative">
        <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-300">
          {HERO_CONTENT.titleHighlight}
        </span>
        <motion.span
          className="absolute -bottom-2 left-0 w-full h-3 bg-cyan-500/20 rounded-full blur-sm"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />
      </span>
    </motion.h1>
  )
}

// ============================================
// Hero Description
// ============================================
function HeroDescription() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="text-lg md:text-xl text-[#FFFFFFBF] max-w-2xl mx-auto mb-10 leading-relaxed"
    >
      {HERO_CONTENT.description}
    </motion.p>
  )
}

// ============================================
// Hero CTA Buttons
// ============================================
function HeroCTAButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="flex flex-col sm:flex-row items-center justify-center gap-4"
    >
      <AnimatedButton href="#contato" variant="primary" icon={<ArrowIcon />}>
        {HERO_CONTENT.primaryCta}
      </AnimatedButton>

      <AnimatedButton href="#projetos" variant="secondary" icon={<ChevronDownIcon />}>
        {HERO_CONTENT.secondaryCta}
      </AnimatedButton>
    </motion.div>
  )
}

// ============================================
// Hero Stats
// ============================================
interface HeroStatsProps {
  stats: HeroStat[]
}

function HeroStats({ stats }: HeroStatsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-16 pt-8 border-t border-white/10"
    >
      {stats.map((stat, index) => (
        <div key={index} className="text-center">
          <div className="text-2xl md:text-3xl font-bold text-[#FAFAFA]">{stat.value}</div>
          <div className="text-sm text-[#FFFFFFBF]">{stat.label}</div>
        </div>
      ))}
    </motion.div>
  )
}

// ============================================
// Scroll Indicator
// ============================================
function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-[#FFFFFFBF] text-xs uppercase tracking-widest">Scroll</span>
      <motion.div
        className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2"
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-cyan-400"
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  )
}

// ============================================
// Hero Section (Main Export)
// ============================================
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      <HeroBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <HeroBadge />
        <HeroTitle />
        <HeroDescription />
        <HeroCTAButtons />
        <HeroStats stats={HERO_STATS} />
      </div>

      <ScrollIndicator />
    </section>
  )
}
