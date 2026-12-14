import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Prithvi Singh Tanwar | Full Stack Developer",
  description:
    "Projects, experience and contact information for Prithvi Singh Tanwar, a full stack developer working with React, Node.js and PostgreSQL.",
  generator: "portfolio.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
