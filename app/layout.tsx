import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CampLearn | Empowering Education in IDP Camps',
  description: 'An offline-first digital learning platform designed to provide high-quality education to underserved communities.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
