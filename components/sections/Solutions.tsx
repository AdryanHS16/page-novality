'use client'

import { motion, type Variants } from 'framer-motion'
import { SOLUTIONS_DATA, SOLUTIONS_SECTION } from '@/lib/constants'
import type { Solution } from '@/lib/types'
import { SectionHeader, Icon, Badge } from '@/components/ui/section-header'
import { MotionGlassCard } from '@/components/ui/glass-card'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <MotionGlassCard variants={itemVariants} className="p-8">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 transition-colors duration-300 group-hover:bg-cyan-500/20">
        <Icon path={solution.iconPath} />
      </div>

      <h3 className="font-display mb-3 text-xl font-semibold text-[#FAFAFA]">
        {solution.title}
      </h3>
      <p className="mb-6 text-sm leading-relaxed text-[#FFFFFFBF]">{solution.description}</p>

      <div className="flex flex-wrap gap-2">
        {solution.benefits.map((benefit) => (
          <Badge key={benefit} variant="outline">
            {benefit}
          </Badge>
        ))}
      </div>
    </MotionGlassCard>
  )
}

export function Solutions() {
  return (
    <section id="solucoes" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-500/2 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeader
          badge={SOLUTIONS_SECTION.badge}
          title={SOLUTIONS_SECTION.title}
          description={SOLUTIONS_SECTION.description}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-3"
        >
          {SOLUTIONS_DATA.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
