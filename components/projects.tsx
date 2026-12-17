"use client"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  BrainCircuit,
  Database,
  Eye,
  FlaskConical,
  Github,
  HeartPulse,
  Leaf,
  type LucideIcon,
} from "lucide-react"

const projects: {
  title: string
  description: string
  tags: string[]
  github: string
  icon: LucideIcon
}[] = [
  {
    title: "VitaGuard AI",
    description:
      "A personal safety-monitoring platform that combines a deterministic risk engine with AI-generated explanations and auditable alert workflows.",
    tags: ["AI Explainability", "Risk Analysis", "Gemini", "MCP"],
    github: "https://github.com/saran709/VitaGuard-AI",
    icon: HeartPulse,
  },
  {
    title: "AquaGuard AI",
    description:
      "Detects unusual water usage with machine learning and pairs the analytics dashboard with a retrieval-augmented conservation assistant.",
    tags: ["Anomaly Detection", "RAG", "FastAPI", "FAISS"],
    github: "https://github.com/saran709/1M1B-IBM-Project",
    icon: Leaf,
  },
  {
    title: "CourseFit AI",
    description:
      "A full-stack elective-allocation system combining AI-powered recommendations, student bidding, and stable course matching.",
    tags: ["AI Recommendations", "FastAPI", "React", "Matching"],
    github: "https://github.com/saran709/CourseFit-AI",
    icon: BrainCircuit,
  },
  {
    title: "Dynamic Task-Planning Agent",
    description:
      "A PyTorch Deep Q-Network learns to navigate an obstacle-filled grid using reward feedback and experience replay.",
    tags: ["Reinforcement Learning", "PyTorch", "DQN", "Python"],
    github: "https://github.com/saran709/AI-Agents-for-Dynamic-Task-Planning",
    icon: Database,
  },
  {
    title: "Adsorption Removal Prediction",
    description:
      "A machine-learning pipeline predicts adsorption removal efficiency and compares linear, random-forest, gradient-boosting, and neural models.",
    tags: ["Machine Learning", "Regression", "Scikit-learn", "Python"],
    github: "https://github.com/saran709/chemical-project",
    icon: FlaskConical,
  },
  {
    title: "AI-Powered Women Safety Monitor",
    description:
      "A computer-vision prototype uses pose landmarks, motion analysis, and silent hand gestures to identify safety signals in real time.",
    tags: ["Computer Vision", "OpenCV", "MediaPipe", "Python"],
    github: "https://github.com/saran709/Real-Time-Women-Safety-",
    icon: Eye,
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative z-10 flex h-full flex-col justify-center overflow-hidden bg-neutral-950/70 py-2 sm:py-3">
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-2 text-center"
        >
          <h2 className="mb-1 text-2xl font-bold text-white sm:text-4xl">Featured Projects</h2>
          <p className="body-copy mx-auto max-w-3xl text-gray-400">
            Applied AI and machine-learning work across language models, recommendations, computer vision, and predictive analytics.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} on GitHub`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="block h-full min-w-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="flex h-full min-h-[128px] flex-col rounded-xl border border-neutral-800 bg-neutral-900/90 p-2.5 transition-all duration-300 group-hover:border-neutral-600 group-hover:shadow-lg group-hover:shadow-neutral-900/50 sm:min-h-[168px] sm:p-4">
                <div className="flex min-w-0 items-start gap-2">
                  <project.icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gray-400 transition-colors group-hover:text-white sm:h-5 sm:w-5" />
                  <h3 className="min-w-0 text-xs font-semibold leading-tight text-white sm:text-base">{project.title}</h3>
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-snug text-gray-400 sm:mt-2 sm:text-sm">
                  {project.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-1 pt-1.5 sm:pt-3">
                  <span className="max-w-[75%] truncate rounded-full bg-neutral-800 px-2 py-0.5 text-[9px] text-gray-300 sm:text-[10px]">
                    {project.tags[0]}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-3 w-3 shrink-0 text-gray-500 transition-colors group-hover:text-white sm:h-4 sm:w-4" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
        <motion.a
          href="https://github.com/saran709?tab=repositories"
          target="_blank"
          rel="noreferrer"
          aria-label="View all repositories on GitHub"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="mx-auto mt-2 inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/80 px-3 py-2 text-xs font-medium text-gray-200 transition-colors hover:border-neutral-600 hover:text-white sm:text-sm"
        >
          <Github aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>View all repositories</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gray-400" />
        </motion.a>
      </div>
    </section>
  )
}
