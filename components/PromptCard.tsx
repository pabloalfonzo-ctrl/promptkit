import Link from 'next/link'
import { Prompt, TOOLS, CATEGORIES } from '@/types'
import { ArrowRight } from 'lucide-react'

const CATEGORY_CLASSES: Record<string, string> = {
  'ux-writing':     'cat-ux-writing',
  'branding':       'cat-branding',
  'research':       'cat-research',
  'design-systems': 'cat-design-systems',
  'accesibilidad':  'cat-accesibilidad',
  'briefs':         'cat-briefs',
  'presentaciones': 'cat-presentaciones',
  'feedback':       'cat-feedback',
  'ideacion':       'cat-ideacion',
  'clientes':       'cat-clientes',
}

export default function PromptCard({ prompt }: { prompt: Prompt }) {
  const catClass = CATEGORY_CLASSES[prompt.category] ?? ''

  return (
    <Link
      href={`/prompts/${prompt.slug}`}
      className={`group flex flex-col bg-white rounded-xl p-5 border border-[var(--border)] hover:border-[var(--border-hover)] hover:shadow-md transition-all relative overflow-hidden ${catClass}`}
    >
      {/* Category accent bar */}
      <div
        className="absolute top-0 left-0 w-1 h-full rounded-l-xl transition-all group-hover:w-[3px]"
        style={{ background: 'var(--cat-color)' }}
      />

      <div className="pl-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-[13.5px] font-semibold text-[var(--text-primary)] leading-snug group-hover:text-[var(--accent)] transition-colors">
            {prompt.title}
          </h3>
          <ArrowRight
            size={13}
            className="text-[var(--text-muted)] shrink-0 mt-0.5 group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all"
          />
        </div>

        {/* Description */}
        <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed mb-4 flex-1">
          {prompt.description}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {prompt.tools.map((tool) => (
            <span
              key={tool}
              className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full border ${TOOLS[tool as keyof typeof TOOLS]?.bg} ${TOOLS[tool as keyof typeof TOOLS]?.color}`}
            >
              {TOOLS[tool as keyof typeof TOOLS]?.label}
            </span>
          ))}
          <span
            className="text-[10.5px] font-medium ml-auto px-2 py-0.5 rounded-full border"
            style={{ background: 'var(--cat-bg)', color: 'var(--cat-color)', borderColor: 'var(--cat-border)' }}
          >
            {CATEGORIES[prompt.category]?.label}
          </span>
        </div>
      </div>
    </Link>
  )
}
