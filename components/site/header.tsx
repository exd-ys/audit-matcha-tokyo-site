"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

type Item = { href: string; label: string }

export function Header({
  items,
  cross,
}: {
  items: Item[]
  /** A link to the other page of the site, shown at the end of the nav. */
  cross: Item
}) {
  const [current, setCurrent] = useState<string | null>(null)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let ticking = false
    const update = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      if (bar.current) {
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, h.scrollTop / max) : 0})`
      }
      let cur: string | null = null
      const sections = document.querySelectorAll<HTMLElement>(
        "main > section, main > #fixes"
      )
      for (const s of Array.from(sections)) {
        if (s.getBoundingClientRect().top <= 110) cur = s.id
      }
      setCurrent(cur?.startsWith("fix") ? "fixes" : cur)
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        update()
        ticking = false
      })
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-ink bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[60px] max-w-[1400px] items-center gap-8 px-[clamp(20px,5vw,72px)] max-[760px]:gap-3">
        <Link
          href="/"
          className="font-heading text-xl font-medium tracking-[0.08em] whitespace-nowrap text-ink uppercase no-underline max-[760px]:text-[17px]"
        >
          Matcha Tokyo.
        </Link>
        <nav
          aria-label="Sections"
          className="ml-auto flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={current === n.href.slice(1) ? "true" : undefined}
              className={cn(
                "border-b border-transparent px-3 py-2 text-[13.5px] tracking-[0.03em] whitespace-nowrap text-ink no-underline hover:border-ink",
                "aria-[current=true]:border-ink aria-[current=true]:font-bold"
              )}
            >
              {n.label}
            </a>
          ))}
          <Link
            href={cross.href}
            className="ml-2 rounded-full border border-ink px-3.5 py-1.5 text-[13.5px] tracking-[0.03em] whitespace-nowrap text-ink no-underline hover:bg-ink hover:text-background"
          >
            {cross.label}
          </Link>
        </nav>
      </div>
      <div
        ref={bar}
        className="absolute -bottom-px left-0 h-[3px] w-full origin-left scale-x-0 bg-tea-d"
      />
    </header>
  )
}
