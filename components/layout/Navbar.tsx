'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useState } from 'react'
import { NAV_LINKS } from '@/lib/constants'
import type { NavLink } from '@/lib/types'
import { BrandLogo } from '@/components/ui/brand-logo'

function NavLinkItem({
  link,
  onNavigate,
}: {
  link: NavLink
  onNavigate?: () => void
}) {
  return (
    <motion.a
      href={link.href}
      onClick={onNavigate}
      className="relative group text-sm font-medium text-[#FFFFFFBF] transition-colors hover:text-[#FAFAFA]"
      whileHover={{ y: -1 }}
    >
      {link.name}
      <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
    </motion.a>
  )
}

function NavCTAButton({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <motion.a
      href="#contato"
      onClick={onNavigate}
      className="group relative overflow-hidden rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-[#0B0C10]"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10">Fale com um Engenheiro</span>
      <motion.div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-cyan-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.a>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5" aria-hidden="true">
      <span
        className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
          open ? 'top-1.5 rotate-45' : 'top-0'
        }`}
      />
      <span
        className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-current transition-opacity duration-300 ${
          open ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <span
        className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
          open ? 'top-1.5 -rotate-45' : 'top-3'
        }`}
      />
    </span>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-4 right-0 left-0 z-50 mx-auto w-[95%] max-w-6xl transition-all duration-300 ${
        scrolled ? 'top-2' : 'top-4'
      }`}
    >
      <nav
        aria-label="Principal"
        className={`flex items-center justify-between overflow-hidden rounded-2xl border border-white/10 px-6 py-4 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'bg-white/8 shadow-lg shadow-cyan-500/5' : 'bg-white/5'
        }`}
      >
        <BrandLogo />

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLinkItem key={link.name} link={link} />
          ))}
        </div>

        <div className="hidden md:block">
          <NavCTAButton />
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#FAFAFA] transition-colors hover:bg-white/5 md:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C10]/95 p-5 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-base font-medium text-[#FFFFFFBF] transition-colors hover:text-[#FAFAFA]"
                >
                  {link.name}
                </a>
              ))}
              <NavCTAButton onNavigate={closeMenu} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
