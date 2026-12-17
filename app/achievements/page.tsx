import type { Metadata } from "next"
import { Achievements } from "@/components/achievements"

export const metadata: Metadata = {
  title: "Achievements | SARAN R",
}

export default function AchievementsPage() {
  return <Achievements />
}
