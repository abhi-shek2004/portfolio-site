import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Abhishek Raj — AI Systems Engineer & Autonomous Agent Architect',
  description:
    'Building production-grade AI systems, autonomous multi-agent pipelines, and distributed infrastructure. NIT Delhi ECE 2023–2027.',
  keywords: [
    'AI Engineer', 'Autonomous Agents', 'LangGraph', 'Multi-Agent Systems',
    'FastAPI', 'RAG Pipeline', 'FAISS', 'Full Stack Developer',
    'NIT Delhi', 'Abhishek Raj',
  ],
  authors: [{ name: 'Abhishek Raj', url: 'https://github.com/abhi-shek2004' }],
  creator: 'Abhishek Raj',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://abhishek-raj.dev',
    title: 'Abhishek Raj — AI Systems Engineer',
    description: 'Building autonomous multi-agent systems and production-grade AI infrastructure.',
    siteName: 'Abhishek Raj',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhishek Raj — AI Systems Engineer',
    description: 'Building autonomous multi-agent systems and production-grade AI infrastructure.',
    creator: '@abhi_shek2004',
  },
  robots: { index: true, follow: true },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#6366F1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
