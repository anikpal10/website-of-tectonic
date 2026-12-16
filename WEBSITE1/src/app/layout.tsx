import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tectonic — Agent Builder Studio | Prompt to Verified Multi-Agent Systems',
  description:
    'Tectonic transforms a single plain-English sentence into a verified, production-ready multi-agent software system inside a live 3D Living Office.',
  icons: {
    icon: '/favicon/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
