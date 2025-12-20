import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Maier Automations | KI-Automatisierung für deutsche KMUs",
  description:
    "Wir automatisieren zeitfressende Prozesse mit n8n Workflows und KI-Agenten. 100% DSGVO-konform, transparente Preise, deutsche Server.",
  keywords: [
    "KI-Automatisierung",
    "n8n",
    "Workflows",
    "KI-Agent",
    "DSGVO",
    "Deutschland",
    "Automatisierung",
    "KMU",
  ],
  authors: [{ name: "Dominik Maier" }],
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://maier-automations.de",
    siteName: "Maier Automations",
    title: "Maier Automations | KI-Automatisierung für deutsche KMUs",
    description:
      "Wir automatisieren zeitfressende Prozesse mit n8n Workflows und KI-Agenten. 100% DSGVO-konform.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
