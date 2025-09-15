import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Footer } from "@/components/footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "Liceo Patria - Bucaramanga",
  description: "Sitio web oficial del Liceo Patria - Institución educativa en Bucaramanga",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} min-h-screen flex flex-col`}>
        <Suspense fallback={<div>Loading...</div>}>
          <div className="flex-1">{children}</div>
          <Footer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
