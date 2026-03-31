import { notFound } from 'next/navigation'
import { getPromptsByTool } from '@/lib/prompts-db'
import { TOOLS, Tool } from '@/types'
import PromptCard from '@/components/PromptCard'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = TOOLS[slug as Tool]
  if (!tool) notFound()

  const prompts = await getPromptsByTool(slug)

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10 mt-12 lg:mt-0">
      <nav className="flex items-center gap-1.5 text-[12px] text-neutral-400 mb-6">
        <Link href="/" className="hover:text-neutral-600 transition-colors">Inicio</Link>
        <ChevronRight size={11} />
        <span className="text-neutral-600">{tool.label}</span>
      </nav>
      <div className="mb-8">
        <h1 className="text-[26px] font-bold text-neutral-900 tracking-tight mb-2">Prompts para {tool.label}</h1>
        <p className="text-[14px] text-neutral-500">{prompts.length} prompts testeados en {tool.label}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prompts.map((prompt) => <PromptCard key={prompt.id} prompt={prompt} />)}
      </div>
    </div>
  )
}
