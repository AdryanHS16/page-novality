'use client'

import { motion } from 'framer-motion'
import { TECHNOLOGIES, TECH_METRICS, TECH_SECTION } from '@/lib/constants'
import type { Technology, TechMetric } from '@/lib/types'
import { SectionHeader } from '@/components/ui/section-header'

// ============================================
// Tech Item Component
// ============================================
interface TechItemProps {
  tech: Technology
}

function TechItem({ tech }: TechItemProps) {
  return (
    <div className="flex-shrink-0 flex items-center gap-3 px-6 py-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300">
      <span className="text-2xl">{tech.icon}</span>
      <span className="text-[#FAFAFA] font-medium whitespace-nowrap">{tech.name}</span>
    </div>
  )
}

// ============================================
// Tech Marquee Component
// ============================================
interface TechMarqueeProps {
  technologies: Technology[]
}

function TechMarquee({ technologies }: TechMarqueeProps) {
  return (
    <div className="relative">
      {/* Gradient fades */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0B0C10] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0B0C10] to-transparent z-10" />

      {/* Scrolling container */}
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-8"
          animate={{ x: [0, -1200] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
        >
          {/* Double items for seamless loop */}
          {[...technologies, ...technologies].map((tech, index) => (
            <TechItem key={`${tech.name}-${index}`} tech={tech} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

// ============================================
// Tech Metrics Grid
// ============================================
interface TechMetricsGridProps {
  metrics: TechMetric[]
}

function TechMetricsGrid({ metrics }: TechMetricsGridProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
    >
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5"
        >
          <div className="text-xl md:text-2xl font-bold text-cyan-400">{metric.value}</div>
          <div className="text-sm text-[#FFFFFFBF]">{metric.label}</div>
        </div>
      ))}
    </motion.div>
  )
}

// ============================================
// TechStack Section (Main Export)
// ============================================
export function TechStack() {
  return (
    <section id="tech" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge={TECH_SECTION.badge}
          title={TECH_SECTION.title}
          description={TECH_SECTION.description}
          className="mb-12"
        />

        <TechMarquee technologies={TECHNOLOGIES} />
        <TechMetricsGrid metrics={TECH_METRICS} />
      </div>
    </section>
  )
}
