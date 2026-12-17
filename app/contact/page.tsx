import type { Metadata } from "next"
import { Contact } from "@/components/contact"

export const metadata: Metadata = {
  title: "Contact | SARAN R",
}

export default function ContactPage() {
  return <Contact />
}
