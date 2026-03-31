import { notFound } from 'next/navigation'
import { getPromptsByCategory } from '@/lib/prompts-db'
import { CATEGORIES, Category } from '@/types'
import PromptCard from '@/components/PromptCard'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = CATEGORIES[slug as Category]
  if (!category) notFound()

  const prompts = await getPromptsByCategory(slug)

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10 mt-12 lg:mt-0">
      <nav className="flex items-center gap-1.5 text-[12px] text-neutral-400 mb-6">
        <Link href="/" className="hover:text-neutral-600 transition-colors">Inicio</Link>
        <ChevronRight size={11} />
        <span className="text-neutral-600">{category.label}</span>
      </nav>
      <div className="mb-8">
        <div className="text-[32px] mb-2">{category.emoji}</div>
        <h1 className="text-[26px] font-bold text-neutral-900 tracking-tight mb-2">{category.label}</h1>
        <p className="text-[14px] text-neutral-500">{category.description} · {prompts.length} prompts</p>
      </div>
      {prompts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prompts.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} />)}
        </div>
      ) : (
        <div className="text-center py-16 text-neutral-400">
          <p className="text-[15px]">Todavía no hay prompts en esta categoría.</p>
          <Link href="/submit" className="text-[13px] text-neutral-900 font-medium mt-2 inline-block hover:underline">
            ¿Tenés uno? Sugerilo →
          </Link>
        </div>
      )}
    </div>
  )
}
