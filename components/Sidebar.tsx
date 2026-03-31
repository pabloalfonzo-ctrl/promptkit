'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { CATEGORIES, NEEDS } from '@/types'
import { Search, ChevronDown, ChevronRight } from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    necesidad: true,
    herramienta: false,
    categoria: false,
  })
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggle = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))

  const isActive = (href: string) => pathname === href

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="px-4 pt-5 pb-3 flex items-center gap-2.5">
        <Link href="/">
          <img src="/capicua-logo.svg" alt="Capicua" className="h-[42px] w-auto" />
        </Link>
        <span
          className="ml-auto text-[9px] font-semibold px-1.5 py-0.5 rounded-full uppercase tracking-wide"
          style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}
        >
          beta
        </span>
      </div>

      {/* Search */}
      <div className="px-3 pb-3">
        <button
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border text-[var(--text-muted)] text-sm hover:border-[var(--accent-border)] hover:bg-[var(--accent-light)] transition-all"
          style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}
          onClick={() => {
            const event = new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true })
            document.dispatchEvent(event)
          }}
        >
          <Search size={12} />
          <span className="text-[12.5px]">Buscar prompts...</span>
          <kbd
            className="ml-auto text-[10px] px-1.5 py-0.5 rounded border"
            style={{ background: 'white', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
          >
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Nav */}
      <nav aria-label="Navegación principal" className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5">

        <NavItem href="/" label="Inicio" emoji="🏠" active={isActive('/')} />
        <NavItem href="/prompts" label="Todos los prompts" emoji="📚" active={isActive('/prompts')} />

        <div className="my-2 mx-1 border-t" style={{ borderColor: 'var(--border)' }} />

        <SectionHeader label="Por necesidad" open={openSections.necesidad} onToggle={() => toggle('necesidad')} />
        {openSections.necesidad && (
          <div className="mb-1">
            {Object.entries(NEEDS).map(([key, need]) => (
              <NavItem key={key} href={`/necesidad/${key}`} label={need.label} emoji={need.emoji} active={isActive(`/necesidad/${key}`)} />
            ))}
          </div>
        )}

        <SectionHeader label="Por herramienta" open={openSections.herramienta} onToggle={() => toggle('herramienta')} />
        {openSections.herramienta && (
          <div className="mb-1">
            <NavItem href="/herramienta/claude" label="Claude" emoji="🟠" active={isActive('/herramienta/claude')} />
            <NavItem href="/herramienta/chatgpt" label="ChatGPT" emoji="🟢" active={isActive('/herramienta/chatgpt')} />
          </div>
        )}

        <SectionHeader label="Por categoría" open={openSections.categoria} onToggle={() => toggle('categoria')} />
        {openSections.categoria && (
          <div className="mb-1">
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <NavItem key={key} href={`/categoria/${key}`} label={cat.label} emoji={cat.emoji} active={isActive(`/categoria/${key}`)} />
            ))}
          </div>
        )}

        <div className="my-2 mx-1 border-t" style={{ borderColor: 'var(--border)' }} />

        <NavItem href="/submit" label="Sugerí un prompt" emoji="✦" active={isActive('/submit')} accent />
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="text-[11px] text-[var(--text-muted)]">Para diseñadores, por diseñadores.</p>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile header */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-3 border-b"
        style={{ background: 'white', borderColor: 'var(--border)' }}
      >
        <Link href="/">
          <img src="/capicua-logo.svg" alt="Capicua" className="h-[33px] w-auto" />
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-[var(--text-secondary)] p-1"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/30 z-30"
          onClick={() => setMobileOpen(false)}
          onKeyDown={(e) => { if (e.key === 'Escape' || e.key === 'Enter') setMobileOpen(false) }}
          role="button"
          tabIndex={0}
          aria-label="Cerrar menú"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-screen w-[260px] bg-white z-40 flex flex-col overflow-hidden transition-transform duration-200 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ borderRight: `1px solid var(--border)` }}
      >
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex fixed top-0 left-0 h-screen w-[260px] bg-white flex-col overflow-hidden z-10"
        style={{ borderRight: `1px solid var(--border)` }}
      >
        {sidebarContent}
      </aside>
    </>
  )
}

function SectionHeader({ label, open, onToggle }: { label: string; open: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center gap-1.5 px-2 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] rounded-md transition-colors hover:bg-[var(--bg)]"
      style={{ color: 'var(--text-muted)' }}
    >
      {open ? <ChevronDown size={10} /> : <ChevronRight size={10} />}
      {label}
    </button>
  )
}

function NavItem({
  href, label, emoji, active, accent
}: {
  href: string; label: string; emoji: string; active: boolean; accent?: boolean
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] transition-all ${
        active
          ? 'font-semibold'
          : accent
          ? 'font-medium'
          : 'font-normal'
      }`}
      style={
        active
          ? { background: 'var(--accent)', color: 'white' }
          : accent
          ? { color: 'var(--accent)', background: 'var(--accent-light)' }
          : { color: 'var(--text-secondary)' }
      }
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.background = accent ? 'var(--accent-light)' : 'var(--bg)'
          e.currentTarget.style.color = accent ? 'var(--accent)' : 'var(--text-primary)'
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = accent ? 'var(--accent-light)' : 'transparent'
          e.currentTarget.style.color = accent ? 'var(--accent)' : 'var(--text-secondary)'
        }
      }}
    >
      <span className="text-[12px] leading-none" aria-hidden="true">{emoji}</span>
      <span>{label}</span>
    </Link>
  )
}
