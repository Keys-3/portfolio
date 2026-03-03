import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { Background3D } from '@/components/background-3d'
import './globals.css'

export const metadata: Metadata = {
  title: 'My App',
  description: 'Created by Myself',
  generator: 'portfolio.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="theme">
          <Background3D />
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
