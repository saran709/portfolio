"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, BrainCircuit, Code2, GraduationCap, Workflow } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const focusAreas = [
  {
    title: "Applied AI",
    description: "LLMs, RAG, and semantic search.",
    icon: BrainCircuit,
  },
  {
    title: "Full-Stack",
    description: "Responsive UI, APIs, and databases.",
    icon: Code2,
  },
  {
    title: "Problem Solving",
    description: "Clear requirements, useful solutions.",
    icon: Workflow,
  },
]

export function About() {
  return (
    <section id="about" className="relative z-10 flex h-full flex-col justify-center overflow-hidden bg-neutral-950/70 py-2 sm:py-4">
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col justify-center gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <div className="grid gap-2 lg:grid-cols-[1.25fr_0.75fr] lg:gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="min-w-0 rounded-2xl border border-neutral-800 bg-neutral-900/90 p-4 sm:rounded-3xl sm:p-7"
          >
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-gray-500 sm:text-xs">About Me</p>
            <h1 className="text-2xl font-bold leading-tight text-white sm:text-4xl">
              Applied AI <span className="text-gray-400">&amp; Full-Stack</span>
            </h1>
            <p className="body-copy mt-2 text-gray-300 sm:mt-4">
              CSE student building practical AI apps and full-stack features.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 sm:mt-5">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-2 text-[10px] font-semibold text-neutral-950 transition-colors hover:bg-gray-200 sm:gap-2 sm:px-4 sm:text-sm"
              >
                Explore projects <ArrowRight aria-hidden="true" className="h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg border border-neutral-700 px-3 py-2 text-[10px] font-semibold text-gray-200 transition-colors hover:bg-neutral-800 sm:px-4 sm:text-sm"
              >
                Contact me
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-4">
            <Card className="min-w-0 gap-1 border-neutral-800 bg-neutral-900/90 py-2">
              <CardHeader className="gap-1 p-3 pb-1 sm:p-4 sm:pb-2">
                <GraduationCap aria-hidden="true" className="mb-1 h-4 w-4 text-gray-400 sm:h-5 sm:w-5" />
                <CardTitle className="text-xs leading-tight text-white sm:text-base">Education</CardTitle>
              </CardHeader>
              <CardContent className="body-copy space-y-0.5 p-3 pt-1 text-gray-400 sm:p-4 sm:pt-1">
                <p className="font-medium text-gray-200">B.E. in CSE</p>
                <p>Paavai Engineering College · 2023–27</p>
                <p>8.0 CGPA</p>
              </CardContent>
            </Card>
            <Card className="min-w-0 gap-1 border-neutral-800 bg-neutral-900/90 py-2">
              <CardHeader className="gap-1 p-3 pb-1 sm:p-4 sm:pb-2">
                <BrainCircuit aria-hidden="true" className="mb-1 h-4 w-4 text-gray-400 sm:h-5 sm:w-5" />
                <CardTitle className="text-xs leading-tight text-white sm:text-base">Building Toward</CardTitle>
              </CardHeader>
              <CardContent className="body-copy p-3 pt-1 text-gray-400 sm:p-4 sm:pt-1">
                AI products connecting models, data, and users.
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {focusAreas.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="min-w-0 gap-1 border-neutral-800 bg-neutral-900/80 py-2 last:col-span-2 last:w-3/4 last:justify-self-center sm:last:col-span-1 sm:last:w-auto sm:last:justify-self-stretch">
              <CardHeader className="gap-1 p-2 pb-1 sm:p-4 sm:pb-2">
                <Icon aria-hidden="true" className="mb-1 h-3.5 w-3.5 text-gray-400 sm:h-5 sm:w-5" />
                <CardTitle className="text-xs leading-tight text-white sm:text-base">{title}</CardTitle>
              </CardHeader>
              <CardContent className="body-copy line-clamp-2 p-2 pt-0 text-gray-400 sm:p-4 sm:pt-0">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
