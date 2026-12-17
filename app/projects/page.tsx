import type { Metadata } from "next"
import { Projects } from "@/components/projects"

export const metadata: Metadata = {
  title: "Projects | SARAN R",
}

export default function ProjectsPage() {
  return <Projects />
}
