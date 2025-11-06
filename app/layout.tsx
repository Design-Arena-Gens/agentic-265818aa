import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'আলটিমেট হারবাল হেয়ার অয়েল - চুল পড়া রোধ ও নতুন চুল গজানোর সমাধান',
  description: 'প্রাকৃতিক হারবাল উপাদান দিয়ে তৈরি বিশেষ চুলের তেল যা চুল পড়া কমায়, নতুন চুল গজায়, চুল ঘন ও মোটা করে, খুশকি ও উকুন দূর করে',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  )
}
