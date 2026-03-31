import { Prompt } from '@/types'

export const PROMPTS: Prompt[] = [
  {
    id: '1',
    slug: 'microcopy-onboarding',
    title: 'Microcopy para flujo de onboarding',
    description: 'Generá todo el copy de un flujo de onboarding mobile en segundos, con consistencia de tono.',
    prompt: `Write all the microcopy for a mobile app onboarding flow (5 screens) for a [product type]. Include: screen headline, body text (2 sentences max), and a CTA button label for each screen. Tone: [warm/professional/playful], and simple.`,
    output_example: `Screen 1 — Welcome\nHeadline: "Your design workflow, elevated"\nBody: "Everything you need to move from idea to delivery, faster. Let's get you set up in 2 minutes."\nCTA: "Get started"\n\nScreen 2 — Your role\nHeadline: "Tell us how you work"\nBody: "We'll customize your experience based on your design style. You can always change this later."\nCTA: "Continue"`,
    tips: [
      'Especificá el tipo de producto para obtener copy más relevante',
      'Probá los tres tonos y elegí el que mejor encaje con tu marca',
      'Podés pedir versiones más cortas agregando "under 8 words" a cada elemento',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'ux-writing',
    needs: ['escribir-copy'],
    tags: ['onboarding', 'mobile', 'copy', 'microcopy'],
    status: 'approved',
    created_at: '2024-01-15',
    uses_count: 142,
  },
  {
    id: '2',
    slug: 'mensajes-de-error',
    title: 'Mensajes de error útiles',
    description: 'Reemplazá los típicos "Error 403" por mensajes que realmente ayudan al usuario.',
    prompt: `Write error messages for [product/feature]. Here are the error states: [list each error scenario]. For each error, write a message that: explains what happened in human language, tells them what to do next, doesn't blame the user, and matches this brand voice: [describe tone].`,
    output_example: `File too large\n"This file is over 10MB — our limit for free accounts. Try compressing it first, or upload a smaller version. Need more space? Upgrade takes 30 seconds."\n\nNo internet connection\n"Looks like you're offline. Your work is saved locally and will sync automatically when you're back online."`,
    tips: [
      'Listá todos los estados de error antes de enviar el prompt',
      'Describí el tono con 3 adjetivos: ej. "friendly, clear, non-technical"',
      'Pedí también el título del error y el CTA de recuperación',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'ux-writing',
    needs: ['escribir-copy'],
    tags: ['errores', 'copy', 'UX', 'mensajes'],
    status: 'approved',
    created_at: '2024-01-16',
    uses_count: 98,
  },
  {
    id: '3',
    slug: 'paleta-de-colores',
    title: 'Paleta de colores con psicología',
    description: 'Generá opciones de paleta con hex codes, psicología del color y roles primario/secundario/acento.',
    prompt: `Provide four color palette options for a [descriptor] brand. Include hex codes, color psychology insights, and recommendations for primary, secondary, and accent color roles.`,
    output_example: `Option 1 — "Grounded Authority"\nPrimary: #1A2B4A (Deep Navy) — Conveys trust, depth, and stability. Ideal for headers and CTAs.\nSecondary: #4A7FA5 (Steel Blue) — Approachable without losing authority. Use for links and secondary elements.\nAccent: #E8A838 (Warm Amber) — Energy and optimism. Sparingly on CTAs and highlights.\nNeutral: #F5F4F0 (Warm White) — Prevents the palette from feeling cold.`,
    tips: [
      'Reemplazá [descriptor] con 3-4 adjetivos de marca: ej. "modern, sustainable, premium"',
      'Pedí también cómo se ve la paleta en dark mode',
      'Claude es especialmente bueno justificando las decisiones de color',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'branding',
    needs: ['crear-marca'],
    tags: ['color', 'paleta', 'branding', 'identidad'],
    status: 'approved',
    created_at: '2024-01-17',
    uses_count: 187,
  },
  {
    id: '4',
    slug: 'guia-voz-de-marca',
    title: 'Guía de voz y personalidad de marca',
    description: 'Creá una guía completa de tono con arquetipos, palabras a usar/evitar y ejemplos antes/después.',
    prompt: `Create a brand voice and personality guide for a [company type] targeting [audience]. Include: brand archetype, 4 core personality traits with descriptions, tone of voice principles, words to use and avoid, and 3 example before/after copy rewrites.`,
    output_example: `Brand Archetype: The Sage\n\nPersonality Traits:\n1. Confident, not arrogant — We share expertise without showing off\n2. Clear, not simple — We respect our audience's intelligence\n\nWords to use: "discover", "insight", "grow", "craft"\nWords to avoid: "revolutionary", "game-changing", "synergy", "leverage"\n\nBefore: "Leverage our industry-leading solutions to optimize your workflow"\nAfter: "Work smarter with tools built around how designers actually think"`,
    tips: [
      'Incluí ejemplos de competidores cuya voz querés diferenciarte',
      'Especificá la plataforma: la voz en Instagram difiere de la de un contrato',
      'Claude genera arquetipos más matizados que ChatGPT para este prompt',
    ],
    tools: ['claude'],
    category: 'branding',
    needs: ['crear-marca'],
    tags: ['voz', 'tono', 'branding', 'copywriting'],
    status: 'approved',
    created_at: '2024-01-18',
    uses_count: 134,
  },
  {
    id: '5',
    slug: 'script-entrevista-usuarios',
    title: 'Script de entrevista a usuarios',
    description: 'Generá un script completo con preguntas de comportamiento, follow-ups y cierre.',
    prompt: `Create a comprehensive user interview script for [product/service] targeting [user type]. Include warm-up questions, behavioral questions that reveal actual usage patterns (not opinions), probing follow-ups, and a closing that surfaces anything the protocol missed.`,
    output_example: `Warm-up (5 min)\n— "Walk me through your typical workday as a designer."\n— "When you think about [product area], what comes to mind first?"\n\nCore questions (20 min)\n— "Tell me about the last time you had to [relevant task]. What happened?"\n— "What did you do when that didn't work as expected?" [follow-up]\n— "How did that make you feel?" [probe]\n\nClosing\n— "Is there anything about your experience I haven't asked about that you think is important?"`,
    tips: [
      'Especificá el objetivo de investigación para que las preguntas sean más focalizadas',
      'Pedí variantes según el perfil: first-time user vs. power user',
      'Agregá "avoid leading questions" al prompt para obtener preguntas más neutrales',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'research',
    needs: ['investigar-usuarios'],
    tags: ['entrevistas', 'research', 'UX', 'script'],
    status: 'approved',
    created_at: '2024-01-19',
    uses_count: 76,
  },
  {
    id: '6',
    slug: 'evaluacion-heuristica',
    title: 'Evaluación heurística con Nielsen',
    description: 'Evaluá tu diseño contra las 10 heurísticas de Nielsen con severidad y recomendaciones concretas.',
    prompt: `Evaluate this design against Nielsen's 10 usability heuristics: [describe the design in detail — screens, flows, interactions, copy]. For each heuristic: score it 1–5 with justification, give a specific example of a violation or compliance, note the severity, and recommend an improvement.`,
    output_example: `1. Visibility of system status — Score: 3/5\nViolation: The upload button doesn't show progress after clicking. Users can't tell if the action registered.\nSeverity: Major\nRecommendation: Add a loading spinner and "Uploading... 45%" text immediately on click.\n\n2. Match between system and real world — Score: 4/5\nCompliance: Form labels use plain language ("Your email" instead of "Email address input field").`,
    tips: [
      'Describí los flujos con detalle: qué hace el usuario, qué ve, qué pasa',
      'Podés pedir que priorice los issues por impacto en conversión',
      'Usalo también para revisar el trabajo de otros antes de dar feedback',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'feedback',
    needs: ['defender-decisiones', 'presentar-disenos'],
    tags: ['heurísticas', 'usabilidad', 'evaluación', 'Nielsen'],
    status: 'approved',
    created_at: '2024-01-20',
    uses_count: 91,
  },
  {
    id: '7',
    slug: 'auditoria-accesibilidad-teclado',
    title: 'Revisión de accesibilidad por teclado',
    description: 'Simulá la navegación solo con teclado y encontrá trampas de foco, elementos inalcanzables y problemas de orden.',
    prompt: `Act as an accessibility reviewer. Walk through this UI as if you can only use a keyboard (Tab, Shift+Tab, Enter, Space, Escape). List the likely tab order from first meaningful interactive element to last. Flag: elements that might be missed or unreachable, modals that don't trap focus correctly, hidden elements that remain focusable, dropdowns that strand focus, and custom controls that behave like unlabeled divs. Suggest concrete fixes in plain language.`,
    output_example: `Tab order analysis:\n1. Skip to main content link (hidden but focusable — ✓)\n2. Logo (non-interactive — should NOT be in tab order)\n3. Nav: Home, About, Pricing, Login\n\nIssues found:\n⚠️ Modal — Focus doesn't trap inside when open. User can Tab behind the overlay.\nFix: Add focus-trap library or implement manual focus management on modal open.\n\n⚠️ Custom dropdown — Built as a <div>, no keyboard support.\nFix: Rebuild as <button> + <ul role="listbox"> or use a native <select>.`,
    tips: [
      'Describí el componente con su estructura HTML si la conocés',
      'Claude es especialmente preciso con los contratos de accesibilidad de componentes',
      'Combinalo con el prompt de screen reader para una auditoría completa',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'accesibilidad',
    needs: ['revisar-accesibilidad'],
    tags: ['accesibilidad', 'teclado', 'WCAG', 'foco'],
    status: 'approved',
    created_at: '2024-01-21',
    uses_count: 54,
  },
  {
    id: '8',
    slug: 'especificacion-componente-design-system',
    title: 'Especificación de componente para Design System',
    description: 'Documentá cualquier componente con anatomía, variantes, props, accesibilidad y guía de uso.',
    prompt: `Write a design system specification for a [component name]. Include: anatomy (labeled parts), variants (list all), props and their accepted values, usage guidelines (when to use / when not to use), accessibility requirements, and code snippet showing basic usage.`,
    output_example: `Component: Toast Notification\n\nAnatomy:\n— Icon (optional)\n— Title (required)\n— Description (optional)\n— Action button (optional)\n— Dismiss button\n\nVariants: success, warning, error, info\n\nProps:\n— variant: "success" | "warning" | "error" | "info"\n— title: string (required)\n— description?: string\n— duration?: number (default: 4000, 0 = persistent)\n\nWhen to use: System feedback after user actions\nWhen NOT to use: Marketing messages or promotional content`,
    tips: [
      'Listá los componentes ya existentes en tu sistema para que mantenga consistencia',
      'Pedí que incluya "dark mode considerations" si tu sistema lo soporta',
      'Usalo para documentar componentes existentes, no solo nuevos',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'design-systems',
    needs: ['armar-sistema'],
    tags: ['design system', 'componentes', 'documentación', 'especificación'],
    status: 'approved',
    created_at: '2024-01-22',
    uses_count: 63,
  },
  {
    id: '9',
    slug: 'brief-creativo-rebrand',
    title: 'Brief creativo para rebrand',
    description: 'Generá un brief completo con objetivos, audiencia, dirección creativa y entregables.',
    prompt: `Write a detailed creative brief for a rebrand of [company type] targeting [audience description]. The new brand should feel [adjectives]. Include: brand overview, target audience, design objectives, tone of voice, deliverables list, and key constraints.`,
    output_example: `Brand Overview\nA 12-year-old accounting firm pivoting to serve creative freelancers and small studios. The current brand feels corporate and cold — misaligned with the new audience.\n\nDesign Objectives\n1. Feel approachable and human without losing credibility\n2. Differentiate from both traditional accounting firms and fintech startups\n3. Work across digital and print with minimal assets\n\nTone of Voice\nStraightforward, warm, quietly confident. Like a brilliant friend who happens to be a CPA.`,
    tips: [
      'Incluí el brief anterior si existe para que Claude identifique qué cambiar',
      'Agregá referencias de marcas que te gusten y explicá por qué',
      'Pedí también una sección de "what success looks like"',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'briefs',
    needs: ['crear-marca'],
    tags: ['brief', 'rebrand', 'identidad', 'estrategia'],
    status: 'approved',
    created_at: '2024-01-23',
    uses_count: 48,
  },
  {
    id: '10',
    slug: 'caso-de-estudio-portfolio',
    title: 'Case study para portfolio',
    description: 'Estructurá el relato de tu proyecto con foco en el proceso de diseño, no solo en los entregables.',
    prompt: `Help me write a design case study for my portfolio. Project: [name]. Company/client: [who]. My role: [what I did]. Duration: [timeline]. Structure it as: The Problem & My Role → The Process & Approach → Key Challenges → The Solution → Results & Impact (with placeholder metrics if unavailable). Keep each section focused on design thinking, not just deliverables.`,
    output_example: `The Problem & My Role\nThe checkout flow had a 68% abandonment rate at the payment step. As the sole UX designer, I owned the full process from discovery to handoff, working alongside one PM and three engineers.\n\nKey Challenges\n— Payment anxiety: Users didn't trust the unfamiliar payment provider\n— Information overload: 14 fields on a single screen\n— Mobile-first reality: 78% of users were on mobile but the design was desktop-first\n\nResults & Impact\n[Placeholder] Checkout completion improved by X% within 30 days of launch.`,
    tips: [
      'Anotá los números reales antes de escribir — Claude puede formatearlos bien pero no los inventa',
      'Pedí que use "first person, active voice" para que suene auténtico',
      'Podés pedirle versiones largas (web) y cortas (LinkedIn) del mismo case study',
    ],
    tools: ['claude', 'chatgpt'],
    category: 'presentaciones',
    needs: ['presentar-disenos'],
    tags: ['portfolio', 'case study', 'presentación', 'storytelling'],
    status: 'approved',
    created_at: '2024-01-24',
    uses_count: 112,
  },
]

export function getPromptBySlug(slug: string): Prompt | undefined {
  return PROMPTS.find((p) => p.slug === slug)
}

export function getPromptsByCategory(category: string): Prompt[] {
  return PROMPTS.filter((p) => p.category === category && p.status === 'approved')
}

export function getPromptsByNeed(need: string): Prompt[] {
  return PROMPTS.filter((p) => p.needs.includes(need as any) && p.status === 'approved')
}

export function getPromptsByTool(tool: string): Prompt[] {
  return PROMPTS.filter((p) => (p.tools.includes(tool as any) || p.tools.includes('ambos')) && p.status === 'approved')
}

export function searchPrompts(query: string): Prompt[] {
  const q = query.toLowerCase()
  return PROMPTS.filter(
    (p) =>
      p.status === 'approved' &&
      (p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q))
  )
}
