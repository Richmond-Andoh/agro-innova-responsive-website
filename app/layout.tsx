import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const dmSans = localFont({
  src: './fonts/dm-sans-latin.woff2',
  weight: '400 700',
  style: 'normal',
  display: 'swap',
  variable: '--font-dm-sans',
})

const manrope = localFont({
  src: './fonts/manrope-latin.woff2',
  weight: '400 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Agro Innova Limited | Digitalizing Agriculture',
  description:
    'Agro Innova Limited is a technology-enabled integrated agribusiness connecting agricultural financing, smallholder production, processing and structured markets in Ghana.',
  icons: {
    icon: '/favicon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#123b2b',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  )
}
