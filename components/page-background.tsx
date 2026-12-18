"use client"

import { motion, useReducedMotion } from "framer-motion"
import { usePathname } from "next/navigation"
import { BackgroundPathsAnimation } from "./background-paths"

const networkNodes = [
  [80, 110], [220, 70], [360, 135], [520, 80], [680, 150],
  [130, 300], [290, 250], [450, 330], [620, 270], [760, 360],
  [210, 500], [390, 470], [570, 540], [730, 510],
] as const

const networkEdges = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 6],
  [2, 7], [3, 7], [4, 8], [5, 6], [6, 7], [7, 8], [8, 9],
  [5, 10], [6, 10], [6, 11], [7, 11], [7, 12], [8, 12],
  [8, 13], [9, 13], [10, 11], [11, 12], [12, 13],
] as const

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
  const isHome = pathname === "/"
  const reduceMotion = useReducedMotion()

  if (!theme && !isHome) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {isHome ? (
        <BackgroundPathsAnimation />
      ) : (
        <svg
          className="page-network-background absolute inset-0 h-full w-full opacity-60"
          viewBox="0 0 800 600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="ai-node-glow">
              <stop stopColor="#67e8f9" stopOpacity="0.85" />
              <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
            </radialGradient>
          </defs>
          {networkEdges.map(([from, to], index) => {
            const [x1, y1] = networkNodes[from]
            const [x2, y2] = networkNodes[to]
            return (
              <g key={`${from}-${to}`}>
                <motion.line
                  className="network-edge"
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#67e8f9"
                  strokeWidth="1.4"
                  initial={{ opacity: 0.18 }}
                  animate={reduceMotion ? { opacity: 0.18 } : { opacity: [0.12, 0.58, 0.12] }}
                  transition={{ duration: 4 + (index % 4), delay: index * 0.1, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  className="network-particle"
                  r="3"
                  fill="#f0fdfa"
                  initial={{ cx: x1, cy: y1, opacity: 0.65 }}
                  animate={reduceMotion
                    ? { cx: x1, cy: y1, opacity: 0.65 }
                    : { cx: [x1, x2], cy: [y1, y2], opacity: [0.25, 0.9, 0.25] }}
                  transition={{ duration: 3 + (index % 4), delay: index * 0.14, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
                />
              </g>
            )
          })}
          {networkNodes.map(([cx, cy], index) => (
            <g key={`${cx}-${cy}`}>
              <circle className="network-glow" cx={cx} cy={cy} r="22" fill="url(#ai-node-glow)" />
              <motion.circle
                className={index % 4 === 0 ? "network-node network-node-accent" : "network-node"}
                cx={cx}
                cy={cy}
                r={index % 4 === 0 ? 4 : 2.5}
                fill={index % 4 === 0 ? "#fbbf24" : "#a5f3fc"}
                initial={{ opacity: 0.5 }}
                animate={reduceMotion ? { opacity: 0.65 } : { opacity: [0.4, 0.95, 0.4] }}
                transition={{ duration: 2.5 + (index % 3), delay: index * 0.16, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                className="network-ring"
                cx={cx}
                cy={cy}
                r="9"
                stroke="#67e8f9"
                strokeWidth="1"
                initial={{ opacity: 0.1, scale: 0.8 }}
                animate={reduceMotion
                  ? { opacity: 0.12, scale: 1 }
                  : { opacity: [0.08, 0.3, 0.08], scale: [0.8, 1.35, 0.8] }}
                transition={{ duration: 3.5 + (index % 4), delay: index * 0.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              />
            </g>
          ))}
        </svg>
      )}
      {theme && (
        <>
          <div
            className="absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full blur-[120px] opacity-[0.12]"
            style={{ backgroundColor: theme.accent }}
          />
          <div className="absolute right-8 top-6 select-none text-[clamp(3rem,12vw,11rem)] font-black tracking-[0.2em] text-white/[0.035]">
            {theme.label}
          </div>
        </>
      )}
    </div>
  )
}
