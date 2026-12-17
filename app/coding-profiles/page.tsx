import type { Metadata } from "next"
import { CodingProfiles } from "@/components/coding-profiles"

export const metadata: Metadata = {
  title: "Coding Profiles | SARAN R",
}

export default function CodingProfilesPage() {
  return <CodingProfiles />
}
