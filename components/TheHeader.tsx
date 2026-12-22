'use client'

import { useEffect, useState } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'What We Do', href: '#business' },
  { label: 'Technology', href: '#technology' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Reels', href: '#reels' },
]

export default function TheHeader() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const closeMenu = () => setOpen(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const ratios = new Map<string, number>()
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        const current = [...ratios.entries()].sort((a, b) => b[1] - a[1])[0]
        if (current && current[1] > 0) setActiveSection(current[0])
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.25, 0.5] },
    )

    for (const id of ['home', ...links.map((link) => link.href.slice(1)), 'contact']) {
      const section = document.getElementById(id)
      if (section) sectionObserver.observe(section)
    }

    return () => sectionObserver.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-20 border-b border-[rgba(20,50,34,.08)] bg-white/[.96] backdrop-blur-[12px]">
      <div className="container-site flex min-h-[82px] items-center justify-between gap-6 to680:min-h-[68px]">
        <a className="flex items-center" href="#home" aria-label="Agro Innova home" onClick={closeMenu}>
          <img
            src="/agroinnova-logo-dark.png"
            alt="Agro Innova Limited — Digitalizing Agriculture in Africa"
            width="1233"
            height="208"
            className="h-[clamp(26px,4vw,42px)] w-auto to680:h-[34px]"
          />
        </a>

        <button
          type="button"
          className="hidden cursor-pointer border-0 bg-transparent px-[6px] py-px text-[26px] leading-[normal] text-forest [font-family:revert] to680:block"
          aria-label="Open navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? '×' : '☰'}
        </button>

        <nav
          className={`flex items-center gap-[26px] text-[13px] font-bold text-[#33463a] to900:gap-[15px] to900:text-[12px] to680:absolute to680:left-0 to680:right-0 to680:top-[68px] to680:flex-col to680:items-stretch to680:gap-[15px] to680:border-b to680:border-line to680:bg-white to680:px-6 to680:pb-6 to680:pt-[18px] to680:shadow-soft ${
            open ? 'to680:flex' : 'to680:hidden'
          }`}
        >
          {links.map((link) => {
            const isActive = activeSection === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                className={`hover:text-forest-mid ${isActive ? 'nav-link-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            )
          })}
          <a
            href="#contact"
            className="btn btn-primary to900:text-[12px] to680:w-full"
            onClick={closeMenu}
          >
            Partner With Us ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
