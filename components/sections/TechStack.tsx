'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { TECHNOLOGIES, TECH_METRICS, TECH_SECTION } from '@/lib/constants'
import type { Technology, TechMetric } from '@/lib/types'
import { SectionHeader } from '@/components/ui/section-header'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'

function TechItem({ tech }: { tech: Technology }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/3 px-6 py-4 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/6">
      <span className="text-2xl" aria-hidden="true">
        {tech.icon}
      </span>
      <span className="font-medium whitespace-nowrap text-[#FAFAFA]">{tech.name}</span>
    </div>
  )
}

function TechMarquee({ technologies }: { technologies: Technology[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const update = () => setDistance(el.scrollWidth / 2)
    update()

    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [technologies])

  return (
    <div className="relative">
      <div className="absolute top-0 bottom-0 left-0 z-10 w-32 bg-linear-to-r from-[#0B0C10] to-transparent" />
      <div className="absolute top-0 right-0 bottom-0 z-10 w-32 bg-linear-to-l from-[#0B0C10] to-transparent" />

      <div className="overflow-hidden">
        <motion.div
          ref={trackRef}
          className="flex gap-8"
          animate={
            reducedMotion || distance === 0
              ? { x: 0 }
              : { x: [0, -distance] }
          }
          transition={
            reducedMotion || distance === 0
              ? undefined
              : {
                  x: {
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: Math.max(distance / 40, 20),
                    ease: 'linear',
                  },
                }
          }
        >
          {[...technologies, ...technologies].map((tech, index) => (
            <TechItem key={`${tech.name}-${index}`} tech={tech} />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function TechMetricsGrid({ metrics }: { metrics: TechMetric[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4"
    >
      {metrics.map((metric) => (
        <div key={metric.label} className="border-y border-white/8 px-2 py-4 text-center md:border-x md:border-y-0 md:first:border-l-0 md:last:border-r-0">
          <div className="text-xl font-bold text-cyan-400 md:text-2xl">{metric.value}</div>
          <div className="text-sm text-[#FFFFFFBF]">{metric.label}</div>
        </div>
      ))}
    </motion.div>
  )
}

export function TechStack() {
  return (
    <section id="tech" className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/1 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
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
