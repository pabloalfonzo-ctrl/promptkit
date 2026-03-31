import Link from 'next/link'
import { NEEDS, TOOLS } from '@/types'
import { getAllPrompts } from '@/lib/prompts-db'
import PromptCard from '@/components/PromptCard'
import { ArrowRight } from 'lucide-react'

export default async function HomePage() {
  const prompts = await getAllPrompts()
  const topByUses = prompts.slice(0, 6)

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10">

      {/* Hero */}
      <div className="mb-12 pt-2">
        <p className="text-[11px] font-semibold text-[var(--accent)] uppercase tracking-[0.15em] mb-3">
          Para diseñadores
        </p>
        <h1 className="font-display text-[40px] lg:text-[52px] font-semibold text-[var(--text-primary)] leading-[1.08] tracking-tight mb-4">
          Prompts que<br />realmente funcionan
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed max-w-md">
          Biblioteca de prompts para Claude y ChatGPT, testeados por diseñadores.
          Organizados por lo que necesitás hacer.
        </p>
      </div>

      {/* Por necesidad */}
      <section className="mb-12">
        <h2 className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-[0.12em] mb-4">
          ¿Qué necesitás hacer?
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {Object.entries(NEEDS).map(([key, need]) => (
            <Link
              key={key}
              href={`/necesidad/${key}`}
              className="flex items-center gap-2.5 px-4 py-3 bg-white border border-[var(--border)] rounded-xl hover:border-[var(--accent-border)] hover:bg-[var(--accent-light)] transition-all group"
            >
              <span className="text-[17px] leading-none" aria-hidden="true">{need.emoji}</span>
              <span className="text-[13px] font-medium text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
                {need.label}
              </span>
              <ArrowRight size={11} className="text-[var(--border-hover)] ml-auto group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* Más usados */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-[0.12em]">
            Más usados
          </h2>
          <Link
            href="/prompts"
            className="text-[12px] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors flex items-center gap-1"
          >
            Ver todos <ArrowRight size={11} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {topByUses.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      </section>

      {/* Por herramienta */}
      <section className="mb-12">
        <h2 className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-[0.12em] mb-4">
          Por herramienta
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {(['claude', 'chatgpt'] as const).map((tool) => {
            const count = prompts.filter((p) => p.tools.includes(tool)).length
            return (
              <Link
                key={tool}
                href={`/herramienta/${tool}`}
                className={`flex items-center gap-3 px-5 py-4 rounded-xl border transition-all hover:shadow-sm group ${TOOLS[tool].bg}`}
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex-1">
                  <p className={`text-[14px] font-semibold ${TOOLS[tool].color}`}>{TOOLS[tool].label}</p>
                  <p className="text-[12px] text-[var(--text-muted)]">{count} prompts disponibles</p>
                </div>
                <ArrowRight size={13} className="text-[var(--border-hover)] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )
          })}
        </div>
      </section>

      {/* CTA contribuir */}
      <section>
        <div
          className="rounded-2xl px-7 py-6 flex items-center justify-between gap-4"
          style={{ background: 'var(--text-primary)' }}
        >
          <div>
            <p className="font-display text-[17px] font-semibold text-white mb-1">
              ¿Tenés un prompt que funciona?
            </p>
            <p className="text-[13px] text-[var(--text-muted)]">
              Compartilo y ayudá a otros diseñadores.
            </p>
          </div>
          <Link
            href="/submit"
            className="shrink-0 text-[13px] font-semibold px-4 py-2 rounded-lg transition-colors"
            style={{ background: 'var(--accent)', color: 'white' }}
          >
            Sugerí un prompt
          </Link>
        </div>
      </section>

    </div>
  )
}
