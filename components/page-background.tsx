"use client"

import { usePathname } from "next/navigation"
import { BackgroundPathsAnimation } from "@/components/background-paths"

const pageThemes: Record<string, { label: string; accent: string }> = {
  "/about": { label: "ABOUT", accent: "#6366f1" },
  "/skills": { label: "SKILLS", accent: "#8b5cf6" },
  "/projects": { label: "PROJECTS", accent: "#06b6d4" },
  "/experience": { label: "EXPERIENCE", accent: "#3b82f6" },
  "/achievements": { label: "ACHIEVEMENTS", accent: "#f59e0b" },
  "/certificates": { label: "CERTIFICATIONS", accent: "#22c55e" },
  "/coding-profiles": { label: "CODING PROFILES", accent: "#f97316" },
  "/contact": { label: "CONTACT", accent: "#ec4899" },
}

export function PageBackground() {
  const pathname = usePathname()
  const theme = pageThemes[pathname]

  if (!theme) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <BackgroundPathsAnimation />
      </div>
      <div
        className="absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full blur-[120px] opacity-[0.12]"
        style={{ backgroundColor: theme.accent }}
      />
      <div className="absolute right-8 top-6 select-none text-[clamp(3rem,12vw,11rem)] font-black tracking-[0.2em] text-white/[0.035]">
        {theme.label}
      </div>
    </div>
  )
}
