import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

import { Band, Split } from "./band"
import { Reveal } from "./reveal"
import { Shot } from "./shot"
import { H2 } from "./type"

export function Tags({ ids, goal }: { ids: string[]; goal: string }) {
  return (
    <div className="mb-5 flex flex-wrap gap-1.5">
      {ids.map((id, i) => (
        <Badge
          key={id}
          variant={i === 0 ? "default" : "outline"}
          className="h-auto rounded-full border-ink px-3 py-[3px] text-xs tracking-[0.07em] uppercase"
        >
          {id}
        </Badge>
      ))}
      <Badge
        variant="outline"
        className="h-auto rounded-full border-ink px-3 py-[3px] text-xs tracking-[0.07em] uppercase"
      >
        {goal}
      </Badge>
    </div>
  )
}

export function IdeaTag() {
  return (
    <Badge
      variant="outline"
      className="mb-5 h-auto rounded-full border-dashed border-amber px-3 py-[3px] text-xs tracking-[0.07em] text-amber uppercase"
    >
      idea, not validated
    </Badge>
  )
}

export function Fig({
  cap,
  tag,
  note,
  children,
}: {
  cap: string
  tag: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <figure className="w-[260px] max-w-full">
      <figcaption className="mb-3 flex justify-between gap-2 text-xs tracking-[0.07em] text-ink uppercase">
        <b className="font-bold">{cap}</b>
        <span>{tag}</span>
      </figcaption>
      {children}
      {note && <p className="mt-3 text-[13px] leading-normal text-mute">{note}</p>}
    </figure>
  )
}

export function Before({ name, alt }: { name: string; alt: string }) {
  return (
    <Fig cap="Before" tag="Observed">
      <Shot name={name} alt={alt} />
    </Fig>
  )
}

export function FixSection({
  id,
  title,
  alt,
  text,
  children,
}: {
  id: string
  title: string
  alt?: boolean
  text: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Band id={id} tone={alt ? "alt" : "paper"}>
      <Split>
        <Reveal>
          <H2>{title}</H2>
          {text}
        </Reveal>
        <Reveal className="flex flex-wrap items-start gap-x-8 gap-y-10">
          {children}
        </Reveal>
      </Split>
    </Band>
  )
}

export { cn }
