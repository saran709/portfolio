import {
  BrainCircuit,
  Braces,
  Bug,
  Code2,
  Cpu,
  Database,
  GitBranch,
  List,
  MessageSquare,
  Network,
  PanelsTopLeft,
  Rocket,
  Route,
  Search,
  Server,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type Skill = {
  name: string
  icon: LucideIcon
}

const skillCategories = [
  {
    title: "Applied AI & LLMs",
    description: "LLM apps and search.",
    skills: [
      { name: "AI applications", icon: BrainCircuit },
      { name: "LLM integration", icon: Sparkles },
      { name: "RAG", icon: Database },
      { name: "Semantic search", icon: Search },
      { name: "Conversational analytics", icon: MessageSquare },
      { name: "Generative AI", icon: Sparkles },
    ] satisfies Skill[],
  },
  {
    title: "Full-Stack Development",
    description: "Web apps, APIs, and data.",
    skills: [
      { name: "Python", icon: Code2 },
      { name: "Java", icon: Braces },
      { name: "JavaScript", icon: Braces },
      { name: "React", icon: PanelsTopLeft },
      { name: "Node.js", icon: Server },
      { name: "Angular", icon: PanelsTopLeft },
      { name: "REST APIs", icon: Network },
      { name: "API & databases", icon: Database },
    ] satisfies Skill[],
  },
  {
    title: "Programming & Algorithms",
    description: "Languages and algorithms.",
    skills: [
      { name: "Java", icon: Braces },
      { name: "Python 3", icon: Code2 },
      { name: "C++", icon: Code2 },
      { name: "Data structures & algorithms", icon: Workflow },
      { name: "Dynamic programming", icon: BrainCircuit },
      { name: "Backtracking", icon: Route },
      { name: "Hashing & Union-Find", icon: Database },
      { name: "Arrays & strings", icon: List },
    ] satisfies Skill[],
  },
  {
    title: "Engineering Toolkit",
    description: "Tools and delivery.",
    skills: [
      { name: "Git & GitHub", icon: GitBranch },
      { name: "Open source", icon: Code2 },
      { name: "IoT", icon: Cpu },
      { name: "Smart automation", icon: Zap },
      { name: "Debugging", icon: Bug },
      { name: "Responsive UI", icon: PanelsTopLeft },
      { name: "Database integration", icon: Database },
      { name: "Feature delivery", icon: Rocket },
    ] satisfies Skill[],
  },
]

export function SkillsCategories() {
  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-2 px-3 sm:gap-3 sm:px-6 lg:grid-cols-2 lg:px-8">
      {skillCategories.map((category) => (
        <Card key={category.title} className="min-w-0 gap-0 border-neutral-800 bg-neutral-900/90 py-1 sm:gap-1 sm:py-2">
          <CardHeader className="gap-1 p-1.5 pb-0.5 sm:p-3 sm:pb-2">
            <CardTitle className="line-clamp-2 min-h-8 text-xs leading-tight text-white sm:min-h-0 sm:text-base">{category.title}</CardTitle>
            <CardDescription className="line-clamp-1 text-xs leading-tight text-gray-400 sm:line-clamp-2 sm:text-sm">{category.description}</CardDescription>
          </CardHeader>
          <CardContent className="p-1.5 pt-0.5 sm:p-3 sm:pt-1">
            <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2 sm:gap-1">
              {category.skills.map(({ name, icon: SkillIcon }) => (
                <li
                  key={name}
                  className="flex min-w-0 items-center gap-1 break-words rounded-md border border-neutral-800 bg-neutral-950/60 px-1 py-0 text-xs leading-tight text-gray-200 sm:gap-2 sm:px-2 sm:py-1 sm:text-sm"
                >
                  <SkillIcon aria-hidden="true" className="h-2.5 w-2.5 shrink-0 text-gray-400 sm:h-3.5 sm:w-3.5" />
                  {name}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
