'use client'

import { motion } from 'framer-motion'
import { FOOTER_LINKS, SOCIAL_LINKS, COMPANY_INFO } from '@/lib/constants'
import type { FooterLinkSection, SocialLink } from '@/lib/types'
import { BrandLogo } from '@/components/ui/brand-logo'
import { SocialIcon } from '@/components/ui/section-header'

function SocialLinks({ links }: { links: SocialLink[] }) {
  return (
    <div className="flex gap-3">
      {links.map((social) => (
        <motion.a
          key={social.name}
          href={social.href}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#FFFFFFBF] transition-all duration-300 hover:border-cyan-400/30 hover:text-cyan-400"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-label={social.name}
        >
          <SocialIcon path={social.iconPath} />
        </motion.a>
      ))}
    </div>
  )
}

function FooterLinkSectionComponent({ section }: { section: FooterLinkSection }) {
  return (
    <div>
      <h4 className="mb-4 font-semibold text-[#FAFAFA]">{section.title}</h4>
      <ul className="space-y-2">
        {section.links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="text-sm text-[#FFFFFFBF] transition-colors hover:text-cyan-400"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <BrandLogo className="mb-4" />
            <p className="mb-4 text-sm leading-relaxed text-[#FFFFFFBF]">
              {COMPANY_INFO.description}
            </p>
            <SocialLinks links={SOCIAL_LINKS} />
          </div>

          {FOOTER_LINKS.map((section) => (
            <FooterLinkSectionComponent key={section.title} section={section} />
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-[#FFFFFFBF]">
            {COMPANY_INFO.copyright.replace('{year}', String(currentYear))}
          </p>
          <div className="flex gap-6">
            {COMPANY_INFO.legalLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-[#FFFFFFBF] transition-colors hover:text-cyan-400"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
