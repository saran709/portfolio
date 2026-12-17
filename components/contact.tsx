"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Link } from "lucide-react"

export function Contact() {
  const contacts = [
    { icon: Mail, label: "Email", value: "saranramesh709@gmail.com", href: "mailto:saranramesh709@gmail.com?subject=Applied%20AI%20%2F%20Full-Stack%20Opportunity" },
    { icon: Github, label: "GitHub", value: "@saran709", href: "https://github.com/saran709" },
    { icon: Linkedin, label: "LinkedIn", value: "SARAN R", href: "https://www.linkedin.com/in/saran709/" },
    { icon: Link, label: "Linktree", value: "SARAN R", href: "https://linktr.ee/saran709" },
  ]

  return (
    <section id="contact" className="relative z-10 flex h-full items-center overflow-hidden bg-neutral-950/70 py-3 sm:py-4">
      <div className="mx-auto w-full max-w-4xl px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-4 text-center sm:mb-8"
        >
          <h2 className="mb-1 text-2xl font-bold text-white sm:text-4xl">Let’s Talk</h2>
          <p className="body-copy mb-3 text-gray-400 sm:mb-8">
            Recruiting for an Applied AI or full-stack role? I’d be glad to talk. Email is the quickest way to reach me.
          </p>
        </motion.div>

        {/* Contact Links Grid */}
        <div className="mb-4 grid grid-cols-2 gap-2 sm:gap-4 sm:mb-8 lg:grid-cols-4">
          {contacts.map((contact, index) => {
            const Icon = contact.icon
            return (
              <motion.a
                key={contact.label}
                href={contact.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group min-w-0 rounded-xl border border-neutral-800 bg-neutral-900 p-3 transition-all duration-300 hover:border-neutral-700 sm:p-6"
              >
                <Icon className="mb-2 h-5 w-5 text-gray-400 transition-colors group-hover:text-white sm:mb-3 sm:h-6 sm:w-6" />
                <div className="body-copy mb-1 text-gray-400">{contact.label}</div>
                <div className="body-copy min-w-0 break-words font-semibold text-white transition-transform group-hover:translate-x-1 [overflow-wrap:anywhere]">
                  {contact.value}
                </div>
              </motion.a>
            )
          })}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button className="w-full max-w-sm rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black hover:bg-gray-200 sm:px-8 sm:py-6 sm:text-base"
            onClick={() => { window.location.href = "mailto:saranramesh709@gmail.com?subject=Applied%20AI%20%2F%20Full-Stack%20Opportunity"; }}>
            Email Me About an Opportunity
          </Button>
        </motion.div>

      </div>
    </section>
  )
}
