"use client"
import { motion } from "framer-motion"
import { Award, ExternalLink } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { certificates } from "@/data/certificates"

export function Certificates() {
  return (
    <section id="certificates" className="relative z-10 flex h-full flex-col justify-center overflow-hidden bg-neutral-950/70 py-2">
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-2 text-center"
        >
          <h2 className="mb-1 text-2xl font-bold text-white sm:text-4xl">Certifications & Courses</h2>
          <p className="body-copy text-gray-400">Professional credentials and continuous learning</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 sm:gap-3">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="group flex h-full min-h-[138px] flex-col gap-0 border-neutral-800 bg-neutral-900/90 py-1 transition-all duration-300 hover:border-neutral-700 hover:shadow-lg hover:shadow-neutral-900/50 sm:gap-1 sm:py-2">
                <CardHeader className="gap-1 p-2 pb-1 sm:p-3 sm:pb-1">
                  <div className="mb-1 flex items-start justify-between">
                    <Award className="h-4 w-4 text-gray-400 transition-colors group-hover:text-white sm:h-5 sm:w-5" />
                  </div>
                  <CardTitle className="text-xs leading-tight text-white sm:text-base">{cert.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-xs leading-snug text-gray-400 sm:text-sm">{cert.organization}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto p-2 pt-1 sm:p-3 sm:pt-1">
                  <p className="mb-1 text-[9px] text-gray-500 sm:text-xs">{cert.date}</p>
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[9px] text-gray-400 transition-colors hover:text-white sm:text-xs"
                    >
                      <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      View Certificate
                    </a>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
