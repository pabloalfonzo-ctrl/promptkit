'use client'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPromptBySlug, getPromptsByCategory } from '@/lib/prompts-db'
import { CATEGORIES, TOOLS } from '@/types'
import { Copy, Check, ChevronRight } from 'lucide-react'
import { useState, use, useEffect } from 'react'
import { Prompt } from '@/types'

const CATEGORY_CLASSES: Record<string, string> = {
  'ux-writing': 'cat-ux-writing', 'branding': 'cat-branding', 'research': 'cat-research',
  'design-systems': 'cat-design-systems', 'accesibilidad': 'cat-accesibilidad', 'briefs': 'cat-briefs',
  'presentaciones': 'cat-presentaciones', 'feedback': 'cat-feedback', 'ideacion': 'cat-ideacion', 'clientes': 'cat-clientes',
}

export default function PromptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [related, setRelated] = useState<Prompt[]>([])
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const p = await getPromptBySlug(slug)
      if (!p) { setLoading(false); return }
      setPrompt(p)
      const rel = await getPromptsByCategory(p.category)
      setRelated(rel.filter((r) => r.slug !== slug).slice(0, 3))
      setLoading(false)
    }
    load()
  }, [slug])

  const handleCopy = () => {
    if (!prompt) return
    navigator.clipboard.writeText(prompt.prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 lg:px-10 py-10 lg:py-10 mt-12 lg:mt-0">
        <div className="animate-pulse space-y-4">
          <div className="h-3 rounded w-1/3" style={{ background: 'var(--border)' }} />
          <div className="h-10 rounded w-2/3" style={{ background: 'var(--border)' }} />
          <div className="h-48 rounded" style={{ background: 'var(--border)' }} />
        </div>
      </div>
    )
  }

  if (!prompt) return notFound()

  const category = CATEGORIES[prompt.category]
  const catClass = CATEGORY_CLASSES[prompt.category] ?? ''

  return (
    <div className={`max-w-3xl mx-auto px-6 lg:px-10 py-10 mt-12 lg:mt-0 ${catClass}`}>

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[11.5px] text-[var(--text-muted)] mb-7">
        <Link href="/" className="hover:text-[var(--text-secondary)] transition-colors">Inicio</Link>
        <ChevronRight size={10} />
        <Link href={`/categoria/${prompt.category}`} className="hover:text-[var(--text-secondary)] transition-colors">
          {category?.label}
        </Link>
        <ChevronRight size={10} />
        <span className="text-[var(--text-secondary)] truncate max-w-[180px]">{prompt.title}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {/* Category badge */}
          <span
            className="text-[11px] font-semibold px-2.5 py-1 rounded-full border"
            style={{ background: 'var(--cat-bg)', color: 'var(--cat-color)', borderColor: 'var(--cat-border)' }}
          >
            {category?.emoji} {category?.label}
          </span>
          {/* Tool badges */}
          {prompt.tools.map((tool) => (
            <span key={tool} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${TOOLS[tool as keyof typeof TOOLS]?.bg} ${TOOLS[tool as keyof typeof TOOLS]?.color}`}>
              {TOOLS[tool as keyof typeof TOOLS]?.label}
            </span>
          ))}
        </div>

        <h1 className="font-display text-[28px] lg:text-[34px] font-semibold text-[var(--text-primary)] leading-tight tracking-tight mb-3">
          {prompt.title}
        </h1>
        <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">{prompt.description}</p>
      </div>

      {/* El prompt */}
      <section className="mb-7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[10.5px] font-semibold text-[var(--text-muted)] uppercase tracking-[0.12em]">El prompt</h2>
          <button
            onClick={handleCopy}
            aria-label={copied ? 'Prompt copiado' : 'Copiar prompt'}
            className="flex items-center gap-1.5 text-[11.5px] font-medium px-3 py-2 rounded-lg border transition-all"
            style={
              copied
                ? { background: '#F0FBF0', borderColor: '#A8D8A8', color: '#2F7A2F' }
                : { background: 'white', borderColor: 'var(--border)', color: 'var(--text-secondary)' }
            }
          >
            {copied ? <Check size={11} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
        </div>

        <div
          className="rounded-xl p-5 relative overflow-hidden"
          style={{ background: '#1C1917' }}
        >
          {/* Accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{ background: 'var(--cat-color, var(--accent))' }}
          />
          <pre className="text-[13px] text-neutral-200 font-mono leading-relaxed whitespace-pre-wrap break-words pt-1">
            {prompt.prompt}
          </pre>
        </div>

        <p className="text-[11px] text-[var(--text-muted)] mt-2">
          Reemplazá los valores entre{' '}
          <span
            className="font-mono px-1 py-0.5 rounded text-[10.5px]"
            style={{ background: 'var(--border)', color: 'var(--text-secondary)' }}
          >
            [corchetes]
          </span>{' '}
          con tu contexto específico.
        </p>
      </section>

      {/* Output de ejemplo */}
      {prompt.output_example && (
        <section className="mb-7">
          <h2 className="text-[10.5px] font-semibold text-[var(--text-muted)] uppercase tracking-[0.12em] mb-3">Output de ejemplo</h2>
          <div
            className="rounded-xl p-5 border"
            style={{ background: 'var(--cat-bg, white)', borderColor: 'var(--cat-border, var(--border))' }}
          >
            <pre className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap break-words font-mono">
              {prompt.output_example}
            </pre>
          </div>
        </section>
      )}

      {/* Tips */}
      {prompt.tips && prompt.tips.length > 0 && (
        <section className="mb-8">
          <h2 className="text-[10.5px] font-semibold text-[var(--text-muted)] uppercase tracking-[0.12em] mb-3">Tips</h2>
          <ul className="space-y-2.5">
            {prompt.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-[13.5px] text-[var(--text-secondary)]">
                <span
                  className="shrink-0 mt-[3px] w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
                  style={{ background: 'var(--cat-color, var(--accent))' }}
                >
                  {i + 1}
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Tags */}
      {prompt.tags && prompt.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-8">
          {prompt.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-1 rounded-full border font-mono"
              style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="text-[10.5px] font-semibold text-[var(--text-muted)] uppercase tracking-[0.12em] mb-3">
            Más en {category?.label}
          </h2>
          <div className="space-y-2">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/prompts/${r.slug}`}
                className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl border transition-all group hover:shadow-sm"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">{r.title}</p>
                  <p className="text-[11.5px] text-[var(--text-muted)] truncate">{r.description}</p>
                </div>
                <ChevronRight size={12} className="text-[var(--text-muted)] shrink-0 group-hover:text-[var(--accent)] transition-colors" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
