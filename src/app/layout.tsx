import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import ThemeRegistry from './components/ThemeRegistry'
import './globals.css'

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })

export const metadata: Metadata = {
  title: 'VMS Super Admin',
  description: 'VMS Super Admin panel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={montserrat.variable}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  )
}
