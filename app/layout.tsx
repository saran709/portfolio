import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Loader from "@/components/ui/loader"
import { PageBackground } from "@/components/page-background"
import { PageGuideChatbot } from "@/components/page-guide-chatbot"
import { SectionNavigation } from "@/components/section-navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { getSiteUrl } from "@/lib/site"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "SARAN R - Applied AI Engineer | Full-Stack Developer",
  description:
    "SARAN R is an Applied AI Engineer and Full-Stack Developer focused on Python, LLM integration, RAG, semantic search, and web applications. CSE student graduating in 2027; open to opportunities.",
  keywords: [
    "SARAN R",
    "Saran R Paavai",
    "saran709",
    "saranr",
    "Saran R",
    "saran r paavai",
    "Paavai Engineering College",
    "Applied AI Engineer",
    "AI Application Developer",
    "Full-Stack Developer",
    "Python",
    "Retrieval-Augmented Generation",
    "RAG",
    "Semantic Search",
    "LLM Integration",
    "Generative AI",
    "LLM workflows",
    "Full Stack Developer",
    "Java",
    "Portfolio",
    "React",
    "Next.js",
  ],
  authors: [{ name: "SARAN R", url: "https://github.com/saran709" }],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: { index: true, follow: true },
  },
  generator: "v0.app",
  applicationName: "SARAN R Portfolio",
  alternates: {
    canonical: "/",
  },
  // icons removed to disable favicon/tab image
  openGraph: {
    title: "SARAN R - Applied AI Engineer | Full-Stack Developer",
    description:
      "Explore SARAN R's applied AI and full-stack projects, experience, and technical background. Contact directly about opportunities.",
    siteName: "SARAN R",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "SARAN R - Applied AI Engineer | Full-Stack Developer",
    description:
      "Applied AI Engineer and Full-Stack Developer building practical applications and exploring AI/LLM workflows.",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="I2BYrsWNantOwzqHl-55e_N4EK6LPyIJlVImBZJWvNg" />
        {/* Schema.org JSON-LD for Person to help search engines associate names/affiliations */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "SARAN R",
              url: getSiteUrl(),
              alternateName: ["saran709", "saranr", "Saran R Paavai", "Saran R"],
              jobTitle: "Applied AI Engineer (Full-Stack)",
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: "Paavai Engineering College",
              },
              sameAs: [
                "https://github.com/saran709",
                "https://www.linkedin.com/in/saran709/",
              ],
              email: "mailto:saranramesh709@gmail.com",
            }),
          }}
        />
      </head>
      <body className={`h-dvh overflow-hidden font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Loader />
          <main className="relative isolate h-full overflow-hidden bg-neutral-950 pb-16 text-white xl:pb-0">
            <PageBackground />
            {children}
          </main>
          <PageGuideChatbot />
          <SectionNavigation />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
