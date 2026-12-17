import type { Metadata } from "next"
import { About } from "@/components/about"

export const metadata: Metadata = {
  title: "About | SARAN R",
}

export default function AboutPage() {
  return <About />
}
