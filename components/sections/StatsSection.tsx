'use client'

import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui/section-header'
import { HERO_STATS, STATS_SECTION, STATS_SHOWCASES } from '@/lib/constants'

type StatsShowcase = (typeof STATS_SHOWCASES)[number]

function RevenuePreview() {
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-4xl bg-[#F8FAFC] p-5 text-[#09090B] shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-7">
      <div className="mb-5 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </div>

      <p className="text-xs font-medium text-[#71717A]">Faturamento - Mês</p>
      <div className="mt-2 flex items-end justify-between gap-4">
        <div className="text-4xl font-semibold tracking-tight md:text-5xl">R$ 225.466</div>
        <div className="rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB]">
          +18.2%
        </div>
      </div>

      <div className="mt-8">
        <svg viewBox="0 0 320 88" className="h-20 w-full">
          <path
            d="M8 64 C32 69, 48 54, 72 60 S110 68, 132 56 S168 43, 192 50 S232 58, 256 39 S292 31, 312 20"
            fill="none"
            stroke="rgba(37,99,235,0.22)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M8 64 C32 69, 48 54, 72 60 S110 68, 132 56 S168 43, 192 50 S232 58, 256 39 S292 31, 312 20"
            fill="none"
            stroke="#2563EB"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="312" cy="20" r="5" fill="#2563EB" />
        </svg>
      </div>
    </div>
  )
}

function AssistantPreview() {
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-4xl bg-[#F8FAFC] p-4 text-[#09090B] shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-6">
      <div className="rounded-3xl border border-[#E4E4E7] bg-white p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-400 to-blue-600 text-sm font-semibold text-white">
            IA
          </div>
          <div>
            <p className="text-xs font-medium text-[#2563EB]">Assistente - Agora</p>
            <h3 className="text-sm font-semibold text-[#18181B]">
              Modelos conectados ao seu processo
            </h3>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#3F3F46]">
          {['OpenAI', 'Anthropic', 'Gemini'].map((model) => (
            <span key={model} className="rounded-full border border-[#E4E4E7] px-3 py-1">
              {model}
            </span>
          ))}
        </div>

        <div className="mt-5 flex justify-end">
          <div className="max-w-[240px] rounded-2xl bg-linear-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-medium text-white shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
            Posso aplicar 8% de desconto neste pedido?
          </div>
        </div>

        <div className="mt-5 space-y-2 text-xs text-[#71717A]">
          <div className="flex items-center justify-between rounded-xl bg-[#F4F4F5] px-3 py-2">
            <span>IA analisando margem</span>
            <span className="font-medium text-[#2563EB]">ok</span>
          </div>
          <div className="rounded-xl bg-[#F4F4F5] px-3 py-2">
            Pode o pedido <span className="font-semibold text-[#2563EB]">#4827</span> continuar
            lucrativo com 8%.
          </div>
        </div>
      </div>
    </div>
  )
}

function ShowcaseVisual({ visual }: Pick<StatsShowcase, 'visual'>) {
  if (visual === 'assistant') {
    return <AssistantPreview />
  }

  return <RevenuePreview />
}

function ShowcaseRow({ item, index }: { item: StatsShowcase; index: number }) {
  const reverse = index % 2 === 1

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <motion.div
        initial={{ opacity: 0, x: reverse ? 24 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
        className={reverse ? 'md:order-2' : undefined}
      >
        <p className="mb-5 text-sm font-medium text-cyan-400">{item.eyebrow}</p>
        <h3 className="font-display max-w-md text-3xl leading-tight font-semibold text-[#FAFAFA] md:text-5xl">
          {item.title}
        </h3>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FFFFFFBF] md:text-lg">
          {item.description}
        </p>

        <ul className="mt-6 space-y-3">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-sm text-[#FAFAFA] md:text-base">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <a
          href="#contato"
          className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-cyan-400 transition-opacity hover:opacity-80"
        >
          {item.linkLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reverse ? -24 : 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, delay: 0.08 }}
        className={reverse ? 'md:order-1' : undefined}
      >
        <ShowcaseVisual visual={item.visual} />
      </motion.div>
    </div>
  )
}

function StatsRail() {
  return (
    <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
      {HERO_STATS.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.1 }}
          className="md:px-8"
        >
          <p className="text-xs tracking-[0.22em] text-cyan-400/80 uppercase">
            Indicador {String(index + 1).padStart(2, '0')}
          </p>
          <div className="font-display mt-3 text-3xl font-semibold text-[#FAFAFA]">
            {stat.value}
          </div>
          <p className="mt-2 text-sm text-[#FFFFFFBF]">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  )
}

export function StatsSection() {
  return (
    <section id="resultados" className="relative py-24 md:py-28">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-500/4 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/12 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <SectionHeader
          badge={STATS_SECTION.badge}
          title={STATS_SECTION.title}
          description={STATS_SECTION.description}
          className="mb-16 md:mb-20"
        />

        <div className="space-y-20 md:space-y-28">
          {STATS_SHOWCASES.map((item, index) => (
            <ShowcaseRow key={item.id} item={item} index={index} />
          ))}
        </div>

        <StatsRail />
      </div>
    </section>
  )
}
