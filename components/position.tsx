"use client"
import { useRef, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const positions = [
  {
    title: "Full Stack Web Developer",
    company: "Websites corporations",
    period: "May 2026 — Present",
    description:
      "Developed full-stack application features with responsive interfaces, backend and database integration, and exploration of LLM, RAG, and semantic-search capabilities.",
    tags: ["Full Stack", "Part-time", "Web Development"],
    link: "",
  },
  {
    title: "Generative AI Intern",
    company: "SURE proED",
    period: "Jan 2026 — May 2026",
    description: "Explored Generative AI workflows with Google Colab while supporting project activities.",
    tags: ["Generative AI", "Google Colab", "Project Management"],
    link: "",
  },
  {
    title: "Java Full Stack Intern",
    company: "Amdox Technologies",
    period: "Dec 2025 — Feb 2026",
    description: "Built practical experience with Java full-stack development and application features.",
    tags: ["Java", "Full Stack", "Internship"],
    link: "",
  },
  {
    title: "AI + Sustainability Intern",
    company: "1M1B (1 Million for 1 Billion)",
    period: "Dec 2025 — Jan 2026",
    description: "Participated in AI and sustainability-focused project work through the 1M1B program.",
    tags: ["Artificial Intelligence", "Generative AI", "Sustainability"],
    link: "",
  },
  {
    title: "React Developer Intern",
    company: "ELiteTech Intern",
    period: "Oct 2025",
    description: "Practiced building interactive React interfaces with reusable components and responsive layouts.",
    tags: ["React.js", "Reusable Components", "Responsive UI"],
    link: "",
  },
  {
    title: "Full Stack Development Intern",
    company: "Cognifyz Technologies",
    period: "Oct 2025",
    description: "Worked through frontend development activities, web interfaces, and application workflows.",
    tags: ["Web Development", "JavaScript", "Frontend"],
    link: "",
  },
  {
    title: "Conversational Data Analysis with LLMs",
    company: "VOIS",
    period: "Sep 2025 — Oct 2025",
    description: "Explored natural-language data analysis, LLM workflows, and ways to make data easier to query.",
    tags: ["Data Analysis", "LLMs", "Conversational AI"],
    link: "",
  },
  {
    title: "Angular Full Stack Intern",
    company: "Infosys Springboard",
    period: "Jul 2025 — Jan 2026",
    description: "Explored Angular components and web interfaces while learning full-stack application architecture.",
    tags: ["Angular", "Frontend", "Full Stack"],
    link: "",
  },
  {
    title: "Full-Stack Developer Intern",
    company: "Accent Techno Soft",
    period: "Jun 2025 — Jul 2025",
    description: "Gained hands-on exposure to web application development and full-stack concepts.",
    tags: ["Web Development", "Full Stack"],
    link: "",
  },
  {
    title: "Development Team Lead",
    company: "Sricoresolutions (Freelance)",
    period: "Jan 2025 — Present",
    description:
      "Led web-development project delivery, coordinated team work, and supported technical training.",
    tags: ["Leadership", "Java", "Mobile Applications"],
    link: "",
  },
  {
    title: "Full-Stack Web Developer Intern",
    company: "Draupathi IT Solutions",
    period: "Jan 2025 — Jan 2026",
    description: "Contributed to application interface development across frontend and backend components.",
    tags: ["Web Development", "Frontend", "Backend"],
    link: "",
  },
  {
    title: "Web Development Intern",
    company: "Corizo Edutech Private Limited",
    period: "Sep 2024 — Oct 2024",
    description: "Practiced HTML, CSS, JavaScript, and responsive web-development fundamentals.",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "",
  },
]

export function Positions() {
  const [open, setOpen] = useState<number | null>(null)
  const scrollRef = useRef<HTMLElement | null>(null)
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const linkedinExperienceUrl = "https://www.linkedin.com/in/saran709/details/experience/"
  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: timelineRef,
    offset: ["start start", "end end"],
  })
  const lineProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  return (
    <section
      id="positions"
      ref={scrollRef}
      className="relative z-10 h-full overflow-y-auto overscroll-contain bg-neutral-950/70 py-4"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <h2 className="mb-1 text-2xl font-bold text-white sm:text-4xl">Relevant Experience</h2>
          <p className="body-copy text-gray-400">
            Experience across full-stack development, Generative AI, and LLM workflows.
          </p>
          <a
            href={linkedinExperienceUrl}
            target="_blank"
            rel="noreferrer"
            className="body-copy mt-4 inline-flex items-center gap-2 text-gray-300 hover:text-white"
          >
            <ExternalLink className="w-4 h-4" />
            View LinkedIn experience
          </a>
        </motion.div>

        <div ref={timelineRef} className="relative mt-5 space-y-4">
          <span aria-hidden="true" className="absolute bottom-0 left-[13px] top-0 w-px bg-neutral-700" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineProgress }}
            className="absolute bottom-0 left-[13px] top-0 w-px origin-top bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-500"
          />
          {positions.map((position, index) => {
            const isOpen = open === index
            const detailsId = `experience-details-${index}`

            return (
              <div key={position.title} className="relative pl-9">
                <span
                  aria-hidden="true"
                  className="absolute left-[8px] top-7 h-2.5 w-2.5 rounded-full border border-neutral-950 bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.65)]"
                />
                <Card className="border-neutral-800 bg-neutral-900/90 transition-colors hover:border-neutral-600">
                  <CardHeader>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={detailsId}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span className="flex items-start justify-between gap-4">
                          <span className="text-xs font-semibold leading-snug text-white sm:text-base">{position.title}</span>
                        <span aria-hidden="true" className="text-xl leading-none text-gray-400">
                          {isOpen ? "−" : "+"}
                        </span>
                      </span>
                        <span className="body-copy mt-2 block text-gray-400">
                        {position.company} <span aria-hidden="true">·</span> {position.period}
                        </span>
                    </button>
                  </CardHeader>
                  {isOpen && (
                    <CardContent id={detailsId} className="pt-0">
                      <p className="body-copy mb-3 text-gray-400">{position.description}</p>
                      <div className="mb-3 flex flex-wrap gap-2">
                        {position.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-neutral-800 px-3 py-1 text-xs text-gray-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={position.link || linkedinExperienceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="body-copy inline-flex items-center gap-2 text-gray-400 hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                        View details
                      </a>
                    </CardContent>
                  )}
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
