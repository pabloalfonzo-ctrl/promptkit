'use client'

import { useState } from 'react'
import { CATEGORIES } from '@/types'
import { ChevronRight, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { submitPrompt } from '@/lib/prompts-db'

export default function SubmitPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: '',
    description: '',
    prompt: '',
    output_example: '',
    category: '',
    tools: [] as string[],
    tips: '',
    author: '',
  })

  const toggleTool = (tool: string) => {
    setForm((prev) => ({
      ...prev,
      tools: prev.tools.includes(tool) ? prev.tools.filter((t) => t !== tool) : [...prev.tools, tool],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const result = await submitPrompt(form)
    setLoading(false)
    if (result.success) {
      setSubmitted(true)
    } else {
      setError('Hubo un error al enviar. Intentá de nuevo.')
    }
  }

  const reset = () => {
    setSubmitted(false)
    setForm({ title: '', description: '', prompt: '', output_example: '', category: '', tools: [], tips: '', author: '' })
  }

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-8 py-20 text-center">
        <CheckCircle size={40} className="text-green-500 mx-auto mb-4" />
        <h1 className="text-[22px] font-bold text-neutral-900 mb-2">¡Gracias por tu contribución!</h1>
        <p className="text-[14px] text-neutral-500 mb-6">
          Tu prompt fue enviado para revisión. Si está bien testeado, lo publicamos en la biblioteca.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="text-[13px] font-medium bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-700 transition-colors">
            Ir al inicio
          </Link>
          <button onClick={reset} className="text-[13px] font-medium border border-neutral-200 text-neutral-600 px-4 py-2 rounded-lg hover:bg-neutral-50 transition-colors">
            Enviar otro
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-8 py-10">
      <nav className="flex items-center gap-1.5 text-[12px] text-neutral-400 mb-6">
        <Link href="/" className="hover:text-neutral-600 transition-colors">Inicio</Link>
        <ChevronRight size={11} />
        <span className="text-neutral-600">Sugerí un prompt</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-[26px] font-bold text-neutral-900 tracking-tight mb-2">Sugerí un prompt</h1>
        <p className="text-[14px] text-neutral-500 leading-relaxed">
          Solo publicamos prompts que realmente funcionan. Incluí un output de ejemplo real
          para que podamos verificarlo antes de publicarlo.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        <Field id="title" label="¿Para qué sirve este prompt?" hint="Sé específico: ej. 'Generar paleta de colores con psicología'">
          <input id="title" required type="text" placeholder="ej. Microcopy para estados vacíos" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} className="input" />
        </Field>

        <Field id="description" label="Descripción corta" hint="Una línea que explique qué problema resuelve">
          <input id="description" required type="text" placeholder="ej. Escribí copy útil y empático para cuando no hay contenido que mostrar"
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input" />
        </Field>

        <Field id="category" label="Categoría">
          <select id="category" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
            <option value="">Elegí una categoría</option>
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <option key={key} value={key}>{cat.emoji} {cat.label}</option>
            ))}
          </select>
        </Field>

        <Field id="tools" label="¿Con qué IA funciona?">
          <div className="flex gap-2" role="group" aria-labelledby="tools-label">
            {[{ id: 'claude', label: '🟠 Claude' }, { id: 'chatgpt', label: '🟢 ChatGPT' }].map((tool) => (
              <button key={tool.id} type="button" onClick={() => toggleTool(tool.id)}
                aria-pressed={form.tools.includes(tool.id)}
                className={`px-4 py-2 rounded-lg border text-[13px] font-medium transition-all ${
                  form.tools.includes(tool.id) ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300'
                }`}>
                {tool.label}
              </button>
            ))}
          </div>
        </Field>

        <Field id="prompt" label="El prompt" hint="Usá [corchetes] para los valores que el usuario debe reemplazar">
          <textarea id="prompt" required rows={6} placeholder="Write a [type] for a [product]..." value={form.prompt}
            onChange={(e) => setForm({ ...form, prompt: e.target.value })} className="input font-mono text-[13px]" />
        </Field>

        <Field id="output_example" label="Output de ejemplo" hint="Pegá un resultado real — esto nos permite verificar que funciona">
          <textarea id="output_example" required rows={5} placeholder="Pegá acá el output real que te dio la IA..."
            value={form.output_example} onChange={(e) => setForm({ ...form, output_example: e.target.value })} className="input font-mono text-[13px]" />
        </Field>

        <Field id="tips" label="Tips (opcional)" hint="Variaciones o contexto útil. Una por línea.">
          <textarea id="tips" rows={3} placeholder="ej. Especificá la industria para resultados más precisos"
            value={form.tips} onChange={(e) => setForm({ ...form, tips: e.target.value })} className="input" />
        </Field>

        <Field id="author" label="Tu nombre (opcional)">
          <input id="author" type="text" placeholder="ej. María García" value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })} className="input" />
        </Field>

        {error && <p className="text-[13px] text-red-500">{error}</p>}

        <button type="submit" disabled={loading || !form.title || !form.prompt || !form.output_example || !form.category || form.tools.length === 0}
          className="w-full bg-neutral-900 text-white text-[14px] font-semibold py-3 rounded-xl hover:bg-neutral-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          {loading ? 'Enviando...' : 'Enviar para revisión'}
        </button>

        <p className="text-[12px] text-neutral-400 text-center">
          Revisamos cada prompt antes de publicarlo. Generalmente en 24–48hs.
        </p>
      </form>
    </div>
  )
}

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label id={`${id}-label`} htmlFor={id} className="block text-[13px] font-semibold text-neutral-700 mb-1">{label}</label>
      {hint && <p className="text-[12px] text-neutral-400 mb-2">{hint}</p>}
      {children}
    </div>
  )
}
