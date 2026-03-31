import type { Metadata } from 'next'
import { Fraunces, DM_Sans } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import SearchModal from '@/components/SearchModal'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  axes: ['opsz'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'PromptKit — Prompts para diseñadores',
  description: 'Biblioteca de prompts de IA testeados por diseñadores. Para Claude y ChatGPT.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`h-full ${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-full bg-[#F8F7F4] font-body">
        <a href="#main-content" className="skip-nav">Ir al contenido principal</a>
        <Sidebar />
        <SearchModal />
        <main id="main-content" className="lg:ml-[260px] min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
