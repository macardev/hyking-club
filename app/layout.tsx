import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Rota Dağcılık Kulübü | Doğayı Keşfet · İzini Bırak",
  description:
    "Rota Dağcılık Kulübü ile güvenli rehberli turlar, ekipman kiralama ve doğa eğitimleri. Her seviyeden yürüyüşçüyle keşfe çıkıyoruz.",
  openGraph: {
    title: "Rota Dağcılık Kulübü | Doğayı Keşfet · İzini Bırak",
    description:
      "Rota Dağcılık Kulübü ile güvenli rehberli turlar, ekipman kiralama ve doğa eğitimleri.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <link
          rel="preload"
          href="/images/parallax-bg.jpg"
          as="image"
          fetchPriority="high"
        />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prerender: [
                {
                  where: { href_matches: "/*" },
                  eagerness: "moderate",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
