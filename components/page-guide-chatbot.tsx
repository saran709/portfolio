"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { MessageCircle, Send, Sparkles, X } from "lucide-react"

type QuickAnswer = {
  label: string
  answer: string
  keywords: string[]
}

type PageGuide = {
  title: string
  summary: string
  quickAnswers: QuickAnswer[]
}

type ChatMessage = {
  id: number
  role: "assistant" | "visitor"
  content: string
}

const pageGuides: Record<string, PageGuide> = {
  "/": {
    title: "Home",
    summary:
      "This is Saran's portfolio homepage. He is an Applied AI Engineer and Full-Stack Developer focused on practical AI workflows, LLM integration, RAG, and semantic search. Use the navigation to explore his work, background, or contact details.",
    quickAnswers: [
      {
        label: "What does Saran work on?",
        answer:
          "Saran builds full-stack applications and explores practical AI workflows, including LLM integration, retrieval-augmented generation (RAG), and semantic search.",
        keywords: ["work", "focus", "special", "role", "ai"],
      },
      {
        label: "How can I get in touch?",
        answer:
          "The Contact page has Saran's email, GitHub, LinkedIn, and Linktree. Email is the quickest way to reach him about Applied AI or full-stack opportunities.",
        keywords: ["contact", "email", "hire", "reach", "opportunity"],
      },
    ],
  },
  "/about": {
    title: "About",
    summary:
      "This page introduces Saran as a CSE student building practical AI apps and full-stack features. It highlights his Applied AI, Full-Stack, and problem-solving focus, plus his B.E. in Computer Science and Engineering at Paavai Engineering College (2023–27).",
    quickAnswers: [
      {
        label: "What is Saran studying?",
        answer:
          "Saran is pursuing a B.E. in Computer Science and Engineering at Paavai Engineering College, from 2023 to 2027. The page lists an 8.0 CGPA.",
        keywords: ["education", "study", "college", "degree", "cgpa"],
      },
      {
        label: "What are his focus areas?",
        answer:
          "His focus areas are Applied AI (LLMs, RAG, and semantic search), Full-Stack development (interfaces, APIs, and databases), and practical problem solving.",
        keywords: ["focus", "skills", "areas", "strength"],
      },
    ],
  },
  "/skills": {
    title: "Skills",
    summary:
      "This page groups Saran's skills into Applied AI & LLMs, Full-Stack Development, Programming & Algorithms, and Engineering Toolkit. It covers AI applications, RAG, semantic search, Python, Java, React, APIs, databases, and more.",
    quickAnswers: [
      {
        label: "Which AI skills are listed?",
        answer:
          "The Applied AI section includes AI applications, LLM integration, RAG, semantic search, conversational analytics, and Generative AI.",
        keywords: ["ai", "llm", "rag", "search", "generative"],
      },
      {
        label: "Which development technologies?",
        answer:
          "The Full-Stack section lists Python, Java, JavaScript, React, Node.js, Angular, REST APIs, and API/database integration.",
        keywords: ["development", "programming", "language", "technology", "stack"],
      },
    ],
  },
  "/projects": {
    title: "Projects",
    summary:
      "This page showcases six applied AI and machine-learning projects, including VitaGuard AI for safety monitoring, AquaGuard AI for water-use analysis, CourseFit AI for elective allocation, a task-planning agent, an adsorption prediction pipeline, and a computer-vision safety monitor. Project cards link to GitHub.",
    quickAnswers: [
      {
        label: "Tell me about VitaGuard AI",
        answer:
          "VitaGuard AI is a personal safety-monitoring platform combining a deterministic risk engine with AI-generated explanations and auditable alert workflows.",
        keywords: ["vitaguard", "safety monitoring", "risk"],
      },
      {
        label: "What is AquaGuard AI?",
        answer:
          "AquaGuard AI detects unusual water usage with machine learning and pairs an analytics dashboard with a retrieval-augmented conservation assistant.",
        keywords: ["aquaguard", "water"],
      },
      {
        label: "Where can I see the code?",
        answer:
          "Each project card links to its GitHub repository. Use the “View all repositories” link below the grid to browse more of Saran's work.",
        keywords: ["code", "github", "repository", "source"],
      },
    ],
  },
  "/experience": {
    title: "Relevant Experience",
    summary:
      "This page presents Saran's experience in a scrollable timeline, spanning full-stack development, Generative AI, and LLM workflows. Expand an entry to see its description and skills, or follow the LinkedIn link for more details.",
    quickAnswers: [
      {
        label: "What kind of experience is shown?",
        answer:
          "The timeline includes full-stack and web-development roles, Generative AI and sustainability projects, internships, and a development team-lead role.",
        keywords: ["experience", "work", "roles", "internship"],
      },
      {
        label: "How do I see role details?",
        answer:
          "Select any role in the timeline to expand it. The expanded entry shows a description, related skills, and a link to view more details.",
        keywords: ["details", "expand", "timeline", "company"],
      },
    ],
  },
  "/achievements": {
    title: "Achievements",
    summary:
      "This page highlights key milestones and accomplishments from Saran's academic, technical, and professional journey.",
    quickAnswers: [
      {
        label: "What is this page for?",
        answer:
          "It collects notable milestones and highlights in one place. For formal courses and credentials, visit the Certifications page.",
        keywords: ["achievement", "milestone", "highlight", "certificate"],
      },
    ],
  },
  "/certificates": {
    title: "Certifications",
    summary:
      "This page lists Saran's professional credentials and courses, with the issuing organization and date. Where available, a certificate can be opened from its card.",
    quickAnswers: [
      {
        label: "Can I view a certificate?",
        answer:
          "Some credential cards include a “View Certificate” link. Select it to open the available certificate details.",
        keywords: ["view", "certificate", "credential", "course"],
      },
    ],
  },
  "/coding-profiles": {
    title: "Coding Profiles",
    summary:
      "This page links to Saran's profiles on GitHub, LeetCode, GeeksforGeeks, HackerRank, Kaggle, Codewars, HackerEarth, AtCoder, and Stack Overflow. It also notes regular practice in Java, Python, C++, algorithms, and problem solving.",
    quickAnswers: [
      {
        label: "Which coding platforms?",
        answer:
          "The page links to GitHub, LeetCode, GeeksforGeeks, HackerRank, Kaggle, Codewars, HackerEarth, AtCoder, and Stack Overflow.",
        keywords: ["platform", "profile", "leetcode", "github", "coding"],
      },
      {
        label: "What does Saran practice?",
        answer:
          "Saran's regular practice covers Java, Python 3, and C++, with a focus on algorithms, dynamic programming, and problem solving.",
        keywords: ["practice", "language", "algorithm", "problem"],
      },
    ],
  },
  "/contact": {
    title: "Contact",
    summary:
      "This page is for reaching Saran about Applied AI or full-stack opportunities. It provides email, GitHub, LinkedIn, and Linktree links; email is the quickest way to get in touch.",
    quickAnswers: [
      {
        label: "What is the best way to reach Saran?",
        answer:
          "Email is the quickest way to reach Saran. You can use saranramesh709@gmail.com or choose the “Email Me About an Opportunity” button.",
        keywords: ["email", "reach", "contact", "hire", "opportunity"],
      },
      {
        label: "Where are the social links?",
        answer:
          "This page has direct links to Saran's GitHub, LinkedIn, and Linktree, alongside his email address.",
        keywords: ["social", "github", "linkedin", "linktree"],
      },
    ],
  },
}

function getGuide(pathname: string) {
  return pageGuides[pathname] ?? pageGuides["/"]
}

function answerQuestion(guide: PageGuide, question: string) {
  const normalizedQuestion = question.toLowerCase()
  const match = guide.quickAnswers.find(({ keywords }) =>
    keywords.some((keyword) => normalizedQuestion.includes(keyword)),
  )

  return match?.answer ?? guide.summary
}

export function PageGuideChatbot() {
  const pathname = usePathname()
  const { resolvedTheme } = useTheme()
  const isLightTheme = resolvedTheme === "light"
  const guide = getGuide(pathname)
  const nextId = useRef(1)
  const inputRef = useRef<HTMLInputElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)
  const [question, setQuestion] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: "assistant", content: `Hi! Welcome to the ${guide.title} page. ${guide.summary}` },
  ])

  useEffect(() => {
    setMessages([
      { id: nextId.current++, role: "assistant", content: `Hi! Welcome to the ${guide.title} page. ${guide.summary}` },
    ])
    setQuestion("")
  }, [guide])

  const sendQuestion = (content: string) => {
    const trimmedContent = content.trim()
    if (!trimmedContent) return

    setMessages((currentMessages) => [
      ...currentMessages,
      { id: nextId.current++, role: "visitor", content: trimmedContent },
      { id: nextId.current++, role: "assistant", content: answerQuestion(guide, trimmedContent) },
    ])
    setQuestion("")
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    sendQuestion(question)
  }

  const openChat = () => {
    setIsOpen(true)
    setShowWelcome(false)
    window.setTimeout(() => inputRef.current?.focus(), 0)
  }

  return (
    <div className="fixed bottom-[4.75rem] right-3 z-[60] flex flex-col items-end gap-3 xl:bottom-6 xl:right-20">
      {isOpen && (
        <section
          aria-label="Portfolio page guide"
          className="flex h-[min(30rem,calc(100dvh-8rem))] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-neutral-700 bg-neutral-950 shadow-2xl shadow-black/50"
        >
          <header className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-950">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-white">Portfolio guide</h2>
                <p className="text-xs text-neutral-400">Here to explain this page</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close portfolio guide"
              className="rounded-lg p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </header>

          <div
            aria-live="polite"
            aria-relevant="additions"
            className="scrollbar-hidden flex-1 space-y-3 overflow-y-auto p-3"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  message.role === "assistant"
                    ? `rounded-bl-md border ${isLightTheme ? "border-slate-300 bg-slate-100 text-slate-900" : "border-neutral-800 bg-neutral-900 text-neutral-200"}`
                    : `ml-auto rounded-br-md ${isLightTheme ? "bg-slate-200 text-slate-900" : "bg-white text-neutral-950"}`
                }`}
              >
                {message.content}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {guide.quickAnswers.map(({ label, answer }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      setMessages((currentMessages) => [
                        ...currentMessages,
                        { id: nextId.current++, role: "visitor", content: label },
                        { id: nextId.current++, role: "assistant", content: answer },
                      ])
                    }}
                    className="rounded-full border border-neutral-700 px-3 py-1.5 text-left text-xs text-neutral-300 transition-colors hover:border-neutral-500 hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-neutral-800 p-3">
            <label className="sr-only" htmlFor="page-guide-question">Ask about this page</label>
            <input
              ref={inputRef}
              id="page-guide-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={`Ask about ${guide.title.toLowerCase()}...`}
              className="min-w-0 flex-1 rounded-xl border border-neutral-700 bg-neutral-900 px-3 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
            />
            <button
              type="submit"
              aria-label="Send question"
              disabled={!question.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-neutral-950 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <div className="flex items-end gap-2">
        {!isOpen && showWelcome && (
          <div className={`relative max-w-[13rem] rounded-2xl rounded-br-md border px-3 py-2 text-xs leading-relaxed shadow-lg ${isLightTheme ? "border-slate-300 bg-slate-100 text-slate-800" : "border-neutral-700 bg-neutral-900 text-neutral-200"}`}>
            <button
              type="button"
              onClick={() => setShowWelcome(false)}
              aria-label="Dismiss welcome message"
              className="absolute -right-2 -top-2 rounded-full border border-neutral-700 bg-neutral-950 p-1 text-neutral-400 hover:text-white"
            >
              <X aria-hidden="true" className="h-3 w-3" />
            </button>
            Hi there! Want a quick tour of this page?
          </div>
        )}
        <button
          type="button"
          onClick={isOpen ? () => setIsOpen(false) : openChat}
          aria-label={isOpen ? "Close portfolio guide" : "Open portfolio guide"}
          aria-expanded={isOpen}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-neutral-700 bg-white text-neutral-950 shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
        >
          {isOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <MessageCircle aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>
    </div>
  )
}
