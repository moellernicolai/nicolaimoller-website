import React from "react"
import type { Metadata, Viewport } from 'next'
import { DM_Sans, JetBrains_Mono, Inter_Tight } from 'next/font/google'

import './globals.css'

const _dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const _jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' })
const _interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', weight: ['800', '900'] })

export const metadata: Metadata = {
  title: 'Nicolai Moller — CPO & Fintech Product Leader',
  description: 'Senior product leader and fintech executive. CPO at Bulder Bank. Building customer-centric digital banking at scale.',
}

export const viewport: Viewport = {
  themeColor: '#141920',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
