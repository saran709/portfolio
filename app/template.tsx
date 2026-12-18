"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export default function Template({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
      className="h-full"
    >
      {children}
    </motion.div>
  )
}
