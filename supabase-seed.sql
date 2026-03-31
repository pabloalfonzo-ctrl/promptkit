insert into prompts (slug, title, description, prompt, output_example, tips, tools, category, needs, tags, status, uses_count) values

('microcopy-onboarding', 'Microcopy para flujo de onboarding', 'Generá todo el copy de un flujo de onboarding mobile en segundos, con consistencia de tono.', 'Write all the microcopy for a mobile app onboarding flow (5 screens) for a [product type]. Include: screen headline, body text (2 sentences max), and a CTA button label for each screen. Tone: [warm/professional/playful], and simple.', 'Screen 1 — Welcome
Headline: "Your design workflow, elevated"
Body: "Everything you need to move from idea to delivery, faster. Let''s get you set up in 2 minutes."
CTA: "Get started"

Screen 2 — Your role
Headline: "Tell us how you work"
Body: "We''ll customize your experience based on your design style. You can always change this later."
CTA: "Continue"', array['Especificá el tipo de producto para obtener copy más relevante', 'Probá los tres tonos y elegí el que mejor encaje con tu marca', 'Podés pedir versiones más cortas agregando "under 8 words" a cada elemento'], array['claude','chatgpt'], 'ux-writing', array['escribir-copy'], array['onboarding','mobile','copy','microcopy'], 'approved', 142),

('mensajes-de-error', 'Mensajes de error útiles', 'Reemplazá los típicos "Error 403" por mensajes que realmente ayudan al usuario.', 'Write error messages for [product/feature]. Here are the error states: [list each error scenario]. For each error, write a message that: explains what happened in human language, tells them what to do next, doesn''t blame the user, and matches this brand voice: [describe tone].', 'File too large
"This file is over 10MB — our limit for free accounts. Try compressing it first, or upload a smaller version. Need more space? Upgrade takes 30 seconds."

No internet connection
"Looks like you''re offline. Your work is saved locally and will sync automatically when you''re back online."', array['Listá todos los estados de error antes de enviar el prompt', 'Describí el tono con 3 adjetivos: ej. "friendly, clear, non-technical"', 'Pedí también el título del error y el CTA de recuperación'], array['claude','chatgpt'], 'ux-writing', array['escribir-copy'], array['errores','copy','UX','mensajes'], 'approved', 98),

('paleta-de-colores', 'Paleta de colores con psicología', 'Generá opciones de paleta con hex codes, psicología del color y roles primario/secundario/acento.', 'Provide four color palette options for a [descriptor] brand. Include hex codes, color psychology insights, and recommendations for primary, secondary, and accent color roles.', 'Option 1 — "Grounded Authority"
Primary: #1A2B4A (Deep Navy) — Conveys trust, depth, and stability. Ideal for headers and CTAs.
Secondary: #4A7FA5 (Steel Blue) — Approachable without losing authority. Use for links and secondary elements.
Accent: #E8A838 (Warm Amber) — Energy and optimism. Sparingly on CTAs and highlights.
Neutral: #F5F4F0 (Warm White) — Prevents the palette from feeling cold.', array['Reemplazá [descriptor] con 3-4 adjetivos de marca: ej. "modern, sustainable, premium"', 'Pedí también cómo se ve la paleta en dark mode', 'Claude es especialmente bueno justificando las decisiones de color'], array['claude','chatgpt'], 'branding', array['crear-marca'], array['color','paleta','branding','identidad'], 'approved', 187),

('guia-voz-de-marca', 'Guía de voz y personalidad de marca', 'Creá una guía completa de tono con arquetipos, palabras a usar/evitar y ejemplos antes/después.', 'Create a brand voice and personality guide for a [company type] targeting [audience]. Include: brand archetype, 4 core personality traits with descriptions, tone of voice principles, words to use and avoid, and 3 example before/after copy rewrites.', 'Brand Archetype: The Sage

Personality Traits:
1. Confident, not arrogant — We share expertise without showing off
2. Clear, not simple — We respect our audience''s intelligence

Words to use: "discover", "insight", "grow", "craft"
Words to avoid: "revolutionary", "game-changing", "synergy", "leverage"

Before: "Leverage our industry-leading solutions to optimize your workflow"
After: "Work smarter with tools built around how designers actually think"', array['Incluí ejemplos de competidores cuya voz querés diferenciarte', 'Especificá la plataforma: la voz en Instagram difiere de la de un contrato', 'Claude genera arquetipos más matizados que ChatGPT para este prompt'], array['claude'], 'branding', array['crear-marca'], array['voz','tono','branding','copywriting'], 'approved', 134),

('script-entrevista-usuarios', 'Script de entrevista a usuarios', 'Generá un script completo con preguntas de comportamiento, follow-ups y cierre.', 'Create a comprehensive user interview script for [product/service] targeting [user type]. Include warm-up questions, behavioral questions that reveal actual usage patterns (not opinions), probing follow-ups, and a closing that surfaces anything the protocol missed.', 'Warm-up (5 min)
— "Walk me through your typical workday as a designer."
— "When you think about [product area], what comes to mind first?"

Core questions (20 min)
— "Tell me about the last time you had to [relevant task]. What happened?"
— "What did you do when that didn''t work as expected?" [follow-up]
— "How did that make you feel?" [probe]

Closing
— "Is there anything about your experience I haven''t asked about that you think is important?"', array['Especificá el objetivo de investigación para que las preguntas sean más focalizadas', 'Pedí variantes según el perfil: first-time user vs. power user', 'Agregá "avoid leading questions" al prompt para obtener preguntas más neutrales'], array['claude','chatgpt'], 'research', array['investigar-usuarios'], array['entrevistas','research','UX','script'], 'approved', 76),

('evaluacion-heuristica', 'Evaluación heurística con Nielsen', 'Evaluá tu diseño contra las 10 heurísticas de Nielsen con severidad y recomendaciones concretas.', 'Evaluate this design against Nielsen''s 10 usability heuristics: [describe the design in detail — screens, flows, interactions, copy]. For each heuristic: score it 1–5 with justification, give a specific example of a violation or compliance, note the severity, and recommend an improvement.', '1. Visibility of system status — Score: 3/5
Violation: The upload button doesn''t show progress after clicking. Users can''t tell if the action registered.
Severity: Major
Recommendation: Add a loading spinner and "Uploading... 45%" text immediately on click.

2. Match between system and real world — Score: 4/5
Compliance: Form labels use plain language ("Your email" instead of "Email address input field").', array['Describí los flujos con detalle: qué hace el usuario, qué ve, qué pasa', 'Podés pedir que priorice los issues por impacto en conversión', 'Usalo también para revisar el trabajo de otros antes de dar feedback'], array['claude','chatgpt'], 'feedback', array['defender-decisiones','presentar-disenos'], array['heurísticas','usabilidad','evaluación','Nielsen'], 'approved', 91),

('auditoria-accesibilidad-teclado', 'Revisión de accesibilidad por teclado', 'Simulá la navegación solo con teclado y encontrá trampas de foco, elementos inalcanzables y problemas de orden.', 'Act as an accessibility reviewer. Walk through this UI as if you can only use a keyboard (Tab, Shift+Tab, Enter, Space, Escape). List the likely tab order from first meaningful interactive element to last. Flag: elements that might be missed or unreachable, modals that don''t trap focus correctly, hidden elements that remain focusable, dropdowns that strand focus, and custom controls that behave like unlabeled divs. Suggest concrete fixes in plain language.', 'Tab order analysis:
1. Skip to main content link (hidden but focusable — ✓)
2. Logo (non-interactive — should NOT be in tab order)
3. Nav: Home, About, Pricing, Login

Issues found:
⚠️ Modal — Focus doesn''t trap inside when open. User can Tab behind the overlay.
Fix: Add focus-trap library or implement manual focus management on modal open.

⚠️ Custom dropdown — Built as a <div>, no keyboard support.
Fix: Rebuild as <button> + <ul role="listbox"> or use a native <select>.', array['Describí el componente con su estructura HTML si la conocés', 'Claude es especialmente preciso con los contratos de accesibilidad de componentes', 'Combinalo con el prompt de screen reader para una auditoría completa'], array['claude','chatgpt'], 'accesibilidad', array['revisar-accesibilidad'], array['accesibilidad','teclado','WCAG','foco'], 'approved', 54),

('especificacion-componente-design-system', 'Especificación de componente para Design System', 'Documentá cualquier componente con anatomía, variantes, props, accesibilidad y guía de uso.', 'Write a design system specification for a [component name]. Include: anatomy (labeled parts), variants (list all), props and their accepted values, usage guidelines (when to use / when not to use), accessibility requirements, and code snippet showing basic usage.', 'Component: Toast Notification

Anatomy:
— Icon (optional)
— Title (required)
— Description (optional)
— Action button (optional)
— Dismiss button

Variants: success, warning, error, info

Props:
— variant: "success" | "warning" | "error" | "info"
— title: string (required)
— description?: string
— duration?: number (default: 4000, 0 = persistent)

When to use: System feedback after user actions
When NOT to use: Marketing messages or promotional content', array['Listá los componentes ya existentes en tu sistema para que mantenga consistencia', 'Pedí que incluya "dark mode considerations" si tu sistema lo soporta', 'Usalo para documentar componentes existentes, no solo nuevos'], array['claude','chatgpt'], 'design-systems', array['armar-sistema'], array['design system','componentes','documentación','especificación'], 'approved', 63),

('brief-creativo-rebrand', 'Brief creativo para rebrand', 'Generá un brief completo con objetivos, audiencia, dirección creativa y entregables.', 'Write a detailed creative brief for a rebrand of [company type] targeting [audience description]. The new brand should feel [adjectives]. Include: brand overview, target audience, design objectives, tone of voice, deliverables list, and key constraints.', 'Brand Overview
A 12-year-old accounting firm pivoting to serve creative freelancers and small studios. The current brand feels corporate and cold — misaligned with the new audience.

Design Objectives
1. Feel approachable and human without losing credibility
2. Differentiate from both traditional accounting firms and fintech startups
3. Work across digital and print with minimal assets

Tone of Voice
Straightforward, warm, quietly confident. Like a brilliant friend who happens to be a CPA.', array['Incluí el brief anterior si existe para que Claude identifique qué cambiar', 'Agregá referencias de marcas que te gusten y explicá por qué', 'Pedí también una sección de "what success looks like"'], array['claude','chatgpt'], 'briefs', array['crear-marca'], array['brief','rebrand','identidad','estrategia'], 'approved', 48),

('caso-de-estudio-portfolio', 'Case study para portfolio', 'Estructurá el relato de tu proyecto con foco en el proceso de diseño, no solo en los entregables.', 'Help me write a design case study for my portfolio. Project: [name]. Company/client: [who]. My role: [what I did]. Duration: [timeline]. Structure it as: The Problem & My Role → The Process & Approach → Key Challenges → The Solution → Results & Impact (with placeholder metrics if unavailable). Keep each section focused on design thinking, not just deliverables.', 'The Problem & My Role
The checkout flow had a 68% abandonment rate at the payment step. As the sole UX designer, I owned the full process from discovery to handoff, working alongside one PM and three engineers.

Key Challenges
— Payment anxiety: Users didn''t trust the unfamiliar payment provider
— Information overload: 14 fields on a single screen
— Mobile-first reality: 78% of users were on mobile but the design was desktop-first

Results & Impact
[Placeholder] Checkout completion improved by X% within 30 days of launch.', array['Anotá los números reales antes de escribir — Claude puede formatearlos bien pero no los inventa', 'Pedí que use "first person, active voice" para que suene auténtico', 'Podés pedir versiones largas (web) y cortas (LinkedIn) del mismo case study'], array['claude','chatgpt'], 'presentaciones', array['presentar-disenos'], array['portfolio','case study','presentación','storytelling'], 'approved', 112);
