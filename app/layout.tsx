import type { Metadata } from "next"
import { Jost, Manrope } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" })
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" })

export const metadata: Metadata = {
  title: "Matcha Tokyo Audit",
  description:
    "An experience and value audit of The Matcha Tokyo Android staging app, with ranked findings, redesigned screens and ideas to add.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn(manrope.variable, jost.variable, "font-sans")}>
      <body>{children}</body>
    </html>
  )
}
