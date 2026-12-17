import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://tectonic.ai'),
  title: 'Tectonic Agent Studio | Enterprise Multi-Agent AI Orchestration & 3D Workspace',
  description:
    'Describe what your team needs in your own word. Tectonic designs verified Google ADK agent teams, visualizes every step in a live 3D Office, and connects via Website API Key or Client SDK.',
  icons: {
    icon: '/favicon/favicon.svg',
  },
  openGraph: {
    title: 'Tectonic Agent Studio | Enterprise Multi-Agent Orchestration',
    description:
      'Design verified Google ADK multi-agent fleets in your own word, monitor them inside a live 3D Office, and deploy anywhere with Website API Keys or Client SDK.',
    images: ['/images/tectonic-og-card.svg'],
  },
}

const THEME_INIT_SCRIPT = `
(function(){
  try {
    var saved = localStorage.getItem('tectonic-theme');
    var theme = (saved === 'dark' || saved === 'light') ? saved : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
