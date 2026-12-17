"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef } from "react"
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  FolderOpen,
  Github,
  House,
  Mail,
  Trophy,
} from "lucide-react"

const sections = [
  { href: "/", label: "Home", icon: House },
  { href: "/about", label: "About", icon: BookOpen },
  { href: "/skills", label: "Skills", icon: Code2 },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/experience", label: "Relevant Experience", icon: Briefcase },
  { href: "/achievements", label: "Achievements", icon: Trophy },
  { href: "/certificates", label: "Certifications", icon: Award },
  { href: "/coding-profiles", label: "Coding Profiles", icon: Github },
  { href: "/contact", label: "Contact", icon: Mail },
]

type TouchStart = {
  x: number
  y: number
  scrollTop: number
  maxScroll: number
  scrollable: HTMLElement | null
}

function findScrollableElement(target: EventTarget | null) {
  let element = target instanceof Element ? target : null

  while (element) {
    if (element instanceof HTMLElement) {
      const overflowY = window.getComputedStyle(element).overflowY
      if ((overflowY === "auto" || overflowY === "scroll") && element.scrollHeight > element.clientHeight + 1) {
        return element
      }
    }
    element = element.parentElement
  }

  return null
}

export function SectionNavigation() {
  const pathname = usePathname()
  const router = useRouter()
  const lastNavigationAt = useRef(0)
  const wheelDistance = useRef(0)
  const touchStart = useRef<TouchStart | null>(null)

  useEffect(() => {
    const currentIndex = sections.findIndex((section) => section.href === pathname)
    if (currentIndex < 0) return

    const navigate = (direction: number, preventDefault: () => void) => {
      const nextIndex = currentIndex + direction
      if (nextIndex < 0 || nextIndex >= sections.length || Date.now() - lastNavigationAt.current < 700) return

      preventDefault()
      lastNavigationAt.current = Date.now()
      router.push(sections[nextIndex].href)
    }

    const isEditableTarget = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest("input, textarea, select, [contenteditable='true']"))

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0 || isEditableTarget(event.target)) return

      const scrollable = findScrollableElement(event.target)
      if (scrollable) {
        const maxScroll = scrollable.scrollHeight - scrollable.clientHeight
        const canScroll = event.deltaY > 0
          ? scrollable.scrollTop < maxScroll - 1
          : scrollable.scrollTop > 1
        if (canScroll) {
          wheelDistance.current = 0
          return
        }
      }

      const direction = Math.sign(event.deltaY)
      if (Math.sign(wheelDistance.current) !== direction) wheelDistance.current = 0
      wheelDistance.current += event.deltaY
      if (Math.abs(wheelDistance.current) < 60) return

      wheelDistance.current = 0
      navigate(direction, () => event.preventDefault())
    }

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1 || isEditableTarget(event.target)) {
        touchStart.current = null
        return
      }

      const touch = event.touches[0]
      const scrollable = findScrollableElement(event.target)
      touchStart.current = {
        x: touch.clientX,
        y: touch.clientY,
        scrollTop: scrollable?.scrollTop ?? 0,
        maxScroll: scrollable ? scrollable.scrollHeight - scrollable.clientHeight : 0,
        scrollable,
      }
    }

    const handleTouchEnd = (event: TouchEvent) => {
      const start = touchStart.current
      const touch = event.changedTouches[0]
      touchStart.current = null
      if (!start || !touch) return

      const deltaX = touch.clientX - start.x
      const deltaY = touch.clientY - start.y
      if (Math.abs(deltaY) < 60 || Math.abs(deltaY) < Math.abs(deltaX) * 1.25) return

      const direction = deltaY < 0 ? 1 : -1
      if (start.scrollable) {
        const canScroll = direction > 0
          ? start.scrollTop < start.maxScroll - 1
          : start.scrollTop > 1
        if (canScroll) return
      }

      navigate(direction, () => event.preventDefault())
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchend", handleTouchEnd, { passive: false })

    return () => {
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchend", handleTouchEnd)
    }
  }, [pathname, router])

  return (
    <nav
      aria-label="Portfolio sections"
      className="scrollbar-hidden fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 flex-row gap-0 overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-900/90 p-1 shadow-xl backdrop-blur-md xl:bottom-auto xl:left-auto xl:right-4 xl:top-1/2 xl:-translate-y-1/2 xl:translate-x-0 xl:flex-col xl:gap-1 xl:overflow-visible xl:p-1.5"
    >
      {sections.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-label={label}
          aria-current={pathname === href ? "page" : undefined}
          title={label}
          className={`group relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white xl:h-9 xl:w-9 ${
            pathname === href
              ? "bg-white text-neutral-950"
              : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
          }`}
        >
          <Icon aria-hidden="true" className="h-4 w-4" />
          <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-neutral-700 bg-neutral-900 px-2 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 xl:bottom-auto xl:left-auto xl:right-full xl:top-1/2 xl:mb-0 xl:mr-3 xl:-translate-y-1/2 xl:translate-x-0">
            {label}
          </span>
        </Link>
      ))}
    </nav>
  )
}
