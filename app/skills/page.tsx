import type { Metadata } from "next"
import { SkillsCategories } from "@/components/skills-categories"

export const metadata: Metadata = {
  title: "Skills | SARAN R",
}

export default function SkillsPage() {
  return (
    <section id="skills" className="relative z-10 flex h-full flex-col justify-center overflow-hidden bg-neutral-950/70 py-2">
      <div className="mb-2 text-center">
        <h1 className="text-2xl font-bold text-white sm:text-4xl">Skills & Expertise</h1>
      </div>
      <SkillsCategories />
    </section>
  )
}
