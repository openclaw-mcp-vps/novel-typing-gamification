import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypeLit — Gamified Typing Practice with Classic Literature',
  description: 'Improve your typing speed and accuracy by practicing with classic novels. Real-time WPM tracking, achievements, and progress visualization.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3906c46d-888b-4986-9280-53a352f8177d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
