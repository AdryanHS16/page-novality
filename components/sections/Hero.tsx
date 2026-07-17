'use client'

import { motion } from 'framer-motion'
import { HERO_CONTENT } from '@/lib/constants'
import { AnimatedButton, ArrowIcon, ChevronDownIcon } from '@/components/ui/animated-button'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'

function HeroBackground() {
  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-cyan-400/5 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-cyan-500/5 to-transparent blur-[80px]" />
      </div>

      <div
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
    </>
  )
}

function HeroBrand() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="font-display mb-5 text-5xl font-semibold tracking-tight text-[#FAFAFA] md:text-6xl lg:text-7xl"
    >
      {HERO_CONTENT.brand}
    </motion.p>
  )
}

function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 backdrop-blur-sm"
    >
      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
      <span className="text-sm text-[#FFFFFFBF]">{HERO_CONTENT.badge}</span>
    </motion.div>
  )
}

function HeroTitle() {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="font-display mb-6 text-balance text-3xl leading-tight font-semibold text-[#FAFAFA] md:text-5xl lg:text-6xl"
    >
      {HERO_CONTENT.titlePrefix}{' '}
      <span className="relative">
        <span className="relative z-10 bg-linear-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">
          {HERO_CONTENT.titleHighlight}
        </span>
        <motion.span
          className="absolute -bottom-2 left-0 h-3 w-full rounded-full bg-cyan-500/20 blur-sm"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />
      </span>
    </motion.h1>
  )
}

function HeroDescription() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-[#FFFFFFBF] md:text-xl"
    >
      {HERO_CONTENT.description}
    </motion.p>
  )
}

function HeroCTAButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="flex flex-col items-center justify-center gap-4 sm:flex-row"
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

function ScrollIndicator({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="mx-auto mt-12 flex w-fit flex-col items-center gap-2 md:mt-16"
    >
      <span className="text-xs tracking-widest text-[#FFFFFFBF] uppercase">Scroll</span>

      <motion.div
        className="flex h-10 w-6 justify-center rounded-full border-2 border-white/20 pt-2"
        initial={{ opacity: 0.5 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1 }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 1.5, repeat: Infinity, repeatType: 'reverse' }
        }
      >
        <motion.div
          className="h-1.5 w-1.5 rounded-full bg-cyan-400"
          animate={reducedMotion ? undefined : { y: [0, 16, 0] }}
          transition={
            reducedMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section
      id="topo"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24 pb-16"
    >
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <HeroBrand />
        <HeroBadge />
        <HeroTitle />
        <HeroDescription />
        <HeroCTAButtons />
        <ScrollIndicator reducedMotion={reducedMotion} />
      </div>
    </section>
  )
}
