import { getAllPrompts } from '@/lib/prompts-db'
import PromptCard from '@/components/PromptCard'

export default async function AllPromptsPage() {
  const prompts = await getAllPrompts()

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10 mt-12 lg:mt-0">
      <div className="mb-8">
        <h1 className="text-[26px] font-bold text-neutral-900 tracking-tight mb-2">Todos los prompts</h1>
        <p className="text-[14px] text-neutral-500">{prompts.length} prompts testeados por diseñadores</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {prompts.map((prompt) => (
          <PromptCard key={prompt.id} prompt={prompt} />
        ))}
      </div>
    </div>
  )
}
