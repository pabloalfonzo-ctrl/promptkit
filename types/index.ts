export type Tool = 'claude' | 'chatgpt' | 'ambos'

export type Category =
  | 'ux-writing'
  | 'branding'
  | 'research'
  | 'design-systems'
  | 'accesibilidad'
  | 'briefs'
  | 'presentaciones'
  | 'feedback'
  | 'ideacion'
  | 'clientes'

export type Need =
  | 'escribir-copy'
  | 'investigar-usuarios'
  | 'presentar-disenos'
  | 'defender-decisiones'
  | 'crear-marca'
  | 'revisar-accesibilidad'
  | 'armar-sistema'

export interface Prompt {
  id: string
  slug: string
  title: string
  description: string
  prompt: string
  output_example?: string
  tips?: string[]
  tools: Tool[]
  category: Category
  needs: Need[]
  tags: string[]
  author?: string
  status: 'approved' | 'pending' | 'rejected'
  created_at: string
  uses_count: number
}

export const CATEGORIES: Record<Category, { label: string; emoji: string; description: string }> = {
  'ux-writing': { label: 'UX Writing', emoji: '✍️', description: 'Copy, microcopy y mensajes de interfaz' },
  'branding': { label: 'Branding', emoji: '🎨', description: 'Identidad visual, paletas y voz de marca' },
  'research': { label: 'Research', emoji: '🔍', description: 'Entrevistas, síntesis y mapas de usuario' },
  'design-systems': { label: 'Design Systems', emoji: '🧩', description: 'Componentes, tokens y documentación' },
  'accesibilidad': { label: 'Accesibilidad', emoji: '♿', description: 'Auditorías WCAG y revisiones inclusivas' },
  'briefs': { label: 'Briefs', emoji: '📋', description: 'Briefs creativos y de proyecto' },
  'presentaciones': { label: 'Presentaciones', emoji: '🎤', description: 'Decks, case studies y propuestas' },
  'feedback': { label: 'Feedback', emoji: '💬', description: 'Crítica de diseño y gestión de feedback' },
  'ideacion': { label: 'Ideación', emoji: '💡', description: 'Brainstorming y exploración conceptual' },
  'clientes': { label: 'Clientes', emoji: '🤝', description: 'Comunicación y gestión de stakeholders' },
}

export const NEEDS: Record<Need, { label: string; emoji: string; categories: Category[] }> = {
  'escribir-copy': { label: 'Escribir copy', emoji: '✍️', categories: ['ux-writing', 'branding'] },
  'investigar-usuarios': { label: 'Investigar usuarios', emoji: '🔍', categories: ['research'] },
  'presentar-disenos': { label: 'Presentar diseños', emoji: '🎤', categories: ['presentaciones', 'feedback'] },
  'defender-decisiones': { label: 'Defender decisiones', emoji: '🛡️', categories: ['feedback', 'clientes'] },
  'crear-marca': { label: 'Crear una marca', emoji: '🎨', categories: ['branding', 'briefs'] },
  'revisar-accesibilidad': { label: 'Revisar accesibilidad', emoji: '♿', categories: ['accesibilidad'] },
  'armar-sistema': { label: 'Armar un sistema', emoji: '🧩', categories: ['design-systems'] },
}

export const TOOLS: Record<Tool, { label: string; color: string; bg: string }> = {
  claude: { label: 'Claude', color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200' },
  chatgpt: { label: 'ChatGPT', color: 'text-green-700', bg: 'bg-green-50 border-green-200' },
  ambos: { label: 'Ambos', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
}
