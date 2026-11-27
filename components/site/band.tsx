import { cn } from "@/lib/utils"

const tones = {
  paper: "bg-background text-body",
  alt: "bg-paper-2 text-body",
  dark: "bg-ink text-[#e6e1db] [&_h2]:text-[#f1ede8] [&_h3]:text-[#f1ede8]",
} as const

export function Band({
  id,
  tone = "paper",
  className,
  children,
}: {
  id?: string
  tone?: keyof typeof tones
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        "border-t border-ink py-[clamp(72px,10vw,128px)]",
        tones[tone],
        className
      )}
    >
      <div className="mx-auto max-w-[1400px] px-[clamp(20px,5vw,72px)]">
        {children}
      </div>
    </section>
  )
}

export function Split({
  even,
  className,
  children,
}: {
  even?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "grid items-start gap-[clamp(40px,6vw,96px)] max-[900px]:grid-cols-1",
        even ? "grid-cols-2" : "grid-cols-[5fr_7fr]",
        className
      )}
    >
      {children}
    </div>
  )
}
