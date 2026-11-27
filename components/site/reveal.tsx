"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/** Fades content in as it scrolls into view. Content stays visible without JavaScript or with reduced motion. */
export function Reveal({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || el.getBoundingClientRect().top < window.innerHeight) {
      setState("shown")
      return
    }
    setState("hidden")
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown")
          io.disconnect()
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)]",
        state === "hidden" && "translate-y-3.5 opacity-0",
        className
      )}
    >
      {children}
    </div>
  )
}
