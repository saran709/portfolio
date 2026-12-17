import type { Metadata } from "next"
import { Certificates } from "@/components/certificates"

export const metadata: Metadata = {
  title: "Certifications | SARAN R",
}

export default function CertificatesPage() {
  return <Certificates />
}
