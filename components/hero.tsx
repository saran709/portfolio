"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Github, Linkedin, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Script from "next/script"
import { BackgroundPathsAnimation } from "./background-paths"

function ImageSlot() {
  const [loaded, setLoaded] = useState(true)

  return (
    <div className="flex-shrink-0">
      {loaded ? (
        <img
          src={encodeURI("/photo.png")}
          alt="Saran"
          className="h-28 w-28 rounded-full object-cover sm:h-56 sm:w-56"
          onError={() => setLoaded(false)}
        />
      ) : (
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-neutral-800 text-gray-400 sm:h-56 sm:w-56">
          SR
        </div>
      )}
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" className="relative h-full min-h-0 flex items-center justify-center overflow-hidden bg-neutral-950 dark:bg-neutral-950">
      {/* Animated Background Paths */}
      <BackgroundPathsAnimation />

      <Script src="https://unpkg.com/@splinetool/viewer@1.11.4/build/spline-viewer.js" type="module" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-full items-center justify-center">
          {/* Center Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex max-w-3xl flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:gap-6"
          >
            {/* image left of name (use /me-cutout.png). Add your cutout to public/me-cutout.png */}
            {/** simple client-side fallback if image is missing */}
            <ImageSlot />

            <div className="w-full text-center">
              <h1 className="mb-3 text-4xl font-bold tracking-tight sm:mb-6 sm:text-6xl lg:text-7xl">
                <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-white/80">SARAN R</span>
              </h1>

              <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-gray-500 sm:mb-4 sm:text-sm sm:tracking-[0.35em]">
                AI Application Development • CSE ’27
              </p>

              <p className="mb-2 text-base font-light text-gray-300 sm:mb-4 sm:text-2xl">Applied AI Engineer | Full-Stack Developer</p>

              <p className="body-copy mb-5 leading-relaxed text-gray-400 sm:mb-12">
                I build full-stack applications and explore practical AI workflows, including LLM integration, RAG, and semantic search.
                Open to Applied AI and full-stack opportunities.
              </p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-4 flex flex-row justify-center gap-2 sm:mb-8 sm:gap-4"
              >
                <Button
                  asChild
                  className="group min-w-0 flex-1 cursor-pointer rounded-lg bg-white px-2 py-2 text-xs font-semibold text-black hover:bg-gray-200 sm:flex-none sm:px-8 sm:py-6 sm:text-base"
                >
                  <Link href="/projects">
                    View My Work
                    <ArrowRight className="ml-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 sm:ml-2 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="min-w-0 flex-1 cursor-pointer rounded-lg border-gray-600 bg-transparent px-2 py-2 text-xs font-semibold text-gray-300 hover:bg-neutral-900 sm:flex-none sm:px-8 sm:py-6 sm:text-base"
                >
                  <Link href="/contact">Get In Touch</Link>
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-wrap justify-center gap-2 sm:gap-4"
              >
                <a
                  href="https://github.com/saran709"
                  aria-label="GitHub profile"
                  className="rounded-full border border-gray-700 p-2 text-gray-400 transition-colors hover:border-gray-500 hover:text-white sm:p-3"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/saran709/"
                  aria-label="LinkedIn profile"
                  className="rounded-full border border-gray-700 p-2 text-gray-400 transition-colors hover:border-gray-500 hover:text-white sm:p-3"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="mailto:saranramesh709@gmail.com"
                  aria-label="Email Saran"
                  className="rounded-full border border-gray-700 p-2 text-gray-400 transition-colors hover:border-gray-500 hover:text-white sm:p-3"
                >
                  <Mail className="w-6 h-6" />
                </a>

                {/* Resume download button - place your resume at `public/resume.pdf` */}
                <Button asChild className="h-10 bg-accent px-3 text-xs text-accent-foreground hover:bg-accent/90 sm:h-auto sm:px-4 sm:py-2 sm:text-sm">
                  <a href="/resume.pdf" download title="Download Resume (PDF)" className="inline-flex items-center gap-2">
                    <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span>Resume</span>
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>


        </div>
      </div>

    </section>
  )
}
