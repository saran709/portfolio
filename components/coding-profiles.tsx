"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"

export function CodingProfiles() {
  const profiles = [
    { name: "GitHub", url: "https://github.com/saran709", icon: <Github className="w-5 h-5" /> },
    { name: "LeetCode", url: "https://leetcode.com/u/saran709/", icon: null },
    { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/user/saran709/", icon: null },
    { name: "HackerRank", url: "https://www.hackerrank.com/saran709", icon: null },
    { name: "Kaggle", url: "https://www.kaggle.com/saran709", icon: null },
    { name: "Codewars", url: "https://www.codewars.com/users/saran709", icon: null },
    { name: "HackerEarth", url: "https://www.hackerearth.com/@saran709", icon: null },
    { name: "AtCoder", url: "https://atcoder.jp/users/saran709", icon: null },
    { name: "Stack Overflow", url: "https://stackoverflow.com/users/29795911/saran-r", icon: null },
  ]

  return (
    <section id="coding-profiles" className="relative z-10 flex h-full flex-col justify-center overflow-hidden bg-neutral-950/70 py-2">
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-3 text-center"
        >
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-gray-500 sm:text-xs">Practice & Community</p>
          <h2 className="text-2xl font-bold text-white sm:text-4xl">Coding Profiles</h2>
          <p className="body-copy mx-auto mt-1 max-w-2xl text-gray-400 sm:mt-2">
            Explore my projects, problem-solving practice, and data-science work across these platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {profiles.map((profile, index) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              viewport={{ once: true }}
              className="group flex min-w-0 items-center justify-between gap-2 rounded-lg border border-neutral-800 bg-neutral-900/90 px-2.5 py-2.5 text-gray-300 transition-colors hover:border-neutral-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white last:col-span-2 last:w-1/2 last:justify-self-center sm:rounded-xl sm:px-4 sm:py-3 sm:last:col-span-1 sm:last:w-auto sm:last:justify-self-stretch"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-neutral-800 text-xs font-semibold text-white sm:h-9 sm:w-9 sm:text-sm">
                  {profile.icon ?? profile.name[0]}
                </span>
                <span className="body-copy truncate font-medium">{profile.name}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="h-3 w-3 shrink-0 text-gray-500 transition-colors group-hover:text-white sm:h-4 sm:w-4" />
            </motion.a>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 p-3 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <p className="body-copy text-gray-400">
            My regular practice covers Java, Python 3, and C++, with a focus on algorithms, dynamic programming, and problem solving.
          </p>
          <Link href="/skills" className="body-copy inline-flex shrink-0 items-center gap-1 font-medium text-white hover:text-gray-300 sm:gap-2">
            Explore skills <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
