"use client"
import { motion } from "framer-motion"
import { Trophy, Lightbulb, Camera, Code, Users, BookOpen, Heart } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { achievements } from "@/data/certificates"

const iconMap = {
  trophy: Trophy,
  lightbulb: Lightbulb,
  camera: Camera,
  code: Code,
  users: Users,
  book: BookOpen,
  heart: Heart,
}

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 flex h-full flex-col justify-center overflow-hidden bg-neutral-950/70 py-2">
      <div className="mx-auto w-full max-w-5xl px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-2 text-center"
        >
          <h2 className="mb-1 text-2xl font-bold text-white sm:text-4xl">Achievements & Highlights</h2>
          <p className="body-copy text-gray-400">Key milestones and notable accomplishments</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 sm:gap-3">
          {achievements.map((achievement, index) => {
            const IconComponent = iconMap[achievement.icon as keyof typeof iconMap]
            return (
              <motion.div
                key={achievement.title}
                className="h-full last:col-span-2 last:w-3/4 last:justify-self-center md:last:col-span-3 md:last:w-2/3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="group flex h-full min-h-[104px] flex-col gap-0 border-neutral-800 bg-neutral-900/90 py-1 transition-all duration-300 hover:border-neutral-700 hover:shadow-lg hover:shadow-neutral-900/50 sm:gap-1 sm:py-2">
                  <CardHeader className="gap-1 p-1.5 pb-0.5 sm:p-3 sm:pb-1">
                    <div className="flex min-w-0 items-start gap-2">
                      <IconComponent className="mt-0.5 h-3 w-3 shrink-0 text-gray-400 transition-colors group-hover:text-white sm:h-5 sm:w-5" />
                      <div className="min-w-0 flex-1">
                        <CardTitle className="text-xs leading-tight text-white sm:text-base">{achievement.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 p-1.5 pt-0.5 sm:p-3 sm:pt-1">
                    <p className="text-xs leading-snug text-gray-400 sm:text-sm">{achievement.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
