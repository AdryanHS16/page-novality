'use client'

import { motion, useMotionValue } from 'framer-motion'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { PROJECTS_DATA, PROJECTS_SECTION } from '@/lib/constants'
import type { Project } from '@/lib/types'
import { SectionHeader, Badge } from '@/components/ui/section-header'

function ProjectMockUI({ gradient }: { gradient: string }) {
  return (
    <div
      className={`relative mb-6 h-48 overflow-hidden rounded-xl bg-linear-to-br ${gradient} transition-transform duration-500 group-hover:scale-[1.02]`}
    >
      <div className="absolute inset-4 rounded-lg border border-white/10 bg-white/8 backdrop-blur-sm">
        <div className="flex gap-1.5 p-3">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
        </div>
        <div className="space-y-2 px-4">
          <div className="h-2 w-3/4 rounded bg-white/10" />
          <div className="h-2 w-1/2 rounded bg-white/10" />
          <div className="mt-4 h-8 w-full rounded bg-white/5" />
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-16 rounded bg-cyan-500/20" />
            <div className="h-6 w-20 rounded bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="w-[350px] shrink-0 md:w-[400px]"
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} de ${PROJECTS_DATA.length}: ${project.title}`}
    >
      <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:bg-white/6">
        <ProjectMockUI gradient={project.gradient} />

        <Badge className="mb-3">{project.category}</Badge>

        <h3 className="mb-2 text-xl font-semibold text-[#FAFAFA]">{project.title}</h3>
        <p className="text-sm leading-relaxed text-[#FFFFFFBF]">{project.description}</p>
      </div>
    </motion.div>
  )
}

function CarouselEdgeMask({ children }: { children: ReactNode }) {
  return (
    <div className="relative [--fade:1.5rem] md:[--fade:2rem] [-webkit-mask-image:linear-gradient(to_right,transparent,black_var(--fade),black_calc(100%-var(--fade)),transparent)] mask-[linear-gradient(to_right,transparent,black_var(--fade),black_calc(100%-var(--fade)),transparent)]">
      {children}
    </div>
  )
}

export function ShowcaseCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 })

  const measure = useCallback(() => {
    const el = containerRef.current
    if (!el) return

    const maxDrag = Math.max(el.scrollWidth - el.offsetWidth, 0)
    setDragConstraints({ left: -maxDrag, right: 0 })

    const current = x.get()
    if (current < -maxDrag) x.set(-maxDrag)
    if (current > 0) x.set(0)
  }, [x])

  useEffect(() => {
    measure()

    const el = containerRef.current
    if (!el) return

    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const nudge = (direction: -1 | 1) => {
    const step = 360
    const next = Math.min(0, Math.max(dragConstraints.left, x.get() + direction * step))
    x.set(next)
  }

  return (
    <section id="projetos" className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge={PROJECTS_SECTION.badge}
          title={PROJECTS_SECTION.title}
          description={PROJECTS_SECTION.description}
        />

        <div className="relative">
          <div className="mb-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => nudge(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#FAFAFA] transition-colors hover:bg-white/5"
              aria-label="Projetos anteriores"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => nudge(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#FAFAFA] transition-colors hover:bg-white/5"
              aria-label="Próximos projetos"
            >
              →
            </button>
          </div>

          <CarouselEdgeMask>
            <motion.div
              ref={containerRef}
              className="flex cursor-grab gap-6 active:cursor-grabbing"
              drag="x"
              dragConstraints={dragConstraints}
              dragElastic={0.1}
              style={{ x }}
              role="region"
              aria-label="Carrossel de projetos"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'ArrowLeft') {
                  event.preventDefault()
                  nudge(1)
                }
                if (event.key === 'ArrowRight') {
                  event.preventDefault()
                  nudge(-1)
                }
              }}
            >
              {PROJECTS_DATA.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          </CarouselEdgeMask>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-center text-sm text-[#FFFFFFBF]"
          >
            {PROJECTS_SECTION.dragHint}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
