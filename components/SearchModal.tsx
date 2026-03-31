'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, ArrowRight } from 'lucide-react'
import { searchPrompts } from '@/lib/prompts-db'
import { Prompt } from '@/types'

export default function SearchModal() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Prompt[]>([])
  const router = useRouter()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    if (query.trim().length < 2) { setResults([]); return }
    const timeout = setTimeout(async () => {
      const data = await searchPrompts(query)
      setResults(data)
    }, 250)
    return () => clearTimeout(timeout)
  }, [query])

  const navigate = (slug: string) => {
    router.push(`/prompts/${slug}`)
    setOpen(false)
    setQuery('')
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-start justify-center pt-[15vh]" onClick={() => setOpen(false)}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[560px] mx-4 overflow-hidden border border-neutral-200" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-100">
          <Search size={16} className="text-neutral-400 shrink-0" />
          <input autoFocus type="text" placeholder="Buscar prompts por tarea, categoría o herramienta..."
            value={query} onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-[14px] text-neutral-900 placeholder:text-neutral-400 outline-none bg-transparent" />
          <kbd className="text-[10px] bg-neutral-100 border border-neutral-200 px-1.5 py-0.5 rounded text-neutral-400">ESC</kbd>
        </div>

        {results.length > 0 && (
          <ul className="py-1.5 max-h-[320px] overflow-y-auto">
            {results.map((prompt) => (
              <li key={prompt.id}>
                <button onClick={() => navigate(prompt.slug)} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-neutral-50 text-left transition-colors group">
                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-medium text-neutral-900 truncate">{prompt.title}</p>
                    <p className="text-[12px] text-neutral-500 truncate">{prompt.description}</p>
                  </div>
                  <ArrowRight size={13} className="text-neutral-300 shrink-0 group-hover:text-neutral-500 transition-colors" />
                </button>
              </li>
            ))}
          </ul>
        )}

        {query.length > 1 && results.length === 0 && (
          <div className="px-4 py-8 text-center text-[13px] text-neutral-400">
            No encontramos prompts para "{query}"
          </div>
        )}

        {query.length === 0 && (
          <div className="px-4 py-4 text-[12px] text-neutral-400">
            Intentá: "microcopy", "branding", "claude", "accesibilidad"...
          </div>
        )}
      </div>
    </div>
  )
}
