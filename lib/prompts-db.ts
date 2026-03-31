import { supabase } from './supabase'
import { Prompt } from '@/types'

export async function getAllPrompts(): Promise<Prompt[]> {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('status', 'approved')
    .order('uses_count', { ascending: false })

  if (error) { console.error(error); return [] }
  return data as Prompt[]
}

export async function getPromptBySlug(slug: string): Promise<Prompt | null> {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'approved')
    .single()

  if (error) { console.error(error); return null }
  return data as Prompt
}

export async function getPromptsByCategory(category: string): Promise<Prompt[]> {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('category', category)
    .eq('status', 'approved')
    .order('uses_count', { ascending: false })

  if (error) { console.error(error); return [] }
  return data as Prompt[]
}

export async function getPromptsByNeed(need: string): Promise<Prompt[]> {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .contains('needs', [need])
    .eq('status', 'approved')
    .order('uses_count', { ascending: false })

  if (error) { console.error(error); return [] }
  return data as Prompt[]
}

export async function getPromptsByTool(tool: string): Promise<Prompt[]> {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .contains('tools', [tool])
    .eq('status', 'approved')
    .order('uses_count', { ascending: false })

  if (error) { console.error(error); return [] }
  return data as Prompt[]
}

export async function searchPrompts(query: string): Promise<Prompt[]> {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('status', 'approved')
    .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
    .order('uses_count', { ascending: false })

  if (error) { console.error(error); return [] }
  return data as Prompt[]
}

export async function submitPrompt(submission: {
  title: string
  description: string
  prompt: string
  output_example: string
  tips: string
  category: string
  tools: string[]
  author: string
}): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase.from('submissions').insert([submission])
  if (error) return { success: false, error: error.message }
  return { success: true }
}

export async function incrementUses(slug: string): Promise<void> {
  await supabase.rpc('increment_uses', { prompt_slug: slug })
}
