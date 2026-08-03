import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://pavanreddy.dev"),
  title: "Suggu Pavan Reddy — Software Engineer & AI Systems Builder",
  description:
    "Full-stack engineer building multi-agent AI systems, enterprise platforms, and production SaaS. Software Engineer at Deloitte USI. 3x Spot Award winner.",
  keywords: [
    "Suggu Pavan Reddy",
    "Software Engineer",
    "Deloitte",
    "AI Engineer",
    "Full Stack Developer",
    "Multi-Agent Systems",
    "Next.js",
    "React",
    "Python",
    "TypeScript",
  ],
  authors: [{ name: "Suggu Pavan Reddy" }],
  creator: "Suggu Pavan Reddy",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pavanreddy.dev",
    title: "Suggu Pavan Reddy — Software Engineer & AI Systems Builder",
    description:
      "Full-stack engineer building multi-agent AI systems, enterprise platforms, and production SaaS. 3x Spot Award winner at Deloitte USI.",
    siteName: "Suggu Pavan Reddy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suggu Pavan Reddy — Software Engineer & AI Systems Builder",
    description:
      "Full-stack engineer building multi-agent AI systems, enterprise platforms, and production SaaS.",
    creator: "@suggupavanreddy",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Suggu Pavan Reddy",
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Deloitte USI",
  },
  url: "https://pavanreddy.dev",
  email: "suggupavanreddy@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/suggupavanreddy",
    "https://linkedin.com/in/suggupavanreddy",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
