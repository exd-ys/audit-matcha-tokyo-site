"use client"

import { useMemo, useState } from "react"

import { Shot } from "@/components/site/shot"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { QaCase, QaStatus } from "@/lib/qa-cases"
import { criterionFor } from "@/lib/qa-extra"
import { cn } from "@/lib/utils"

const statusStyle: Record<QaStatus, string> = {
  Passed: "border-tea-d bg-mint text-tea-d",
  Failed: "border-destructive bg-[#fbeae6] text-destructive",
  Blocked: "border-amber bg-[#f7eee3] text-amber",
  "Not Executed": "border-mute bg-paper-2 text-mute",
}

export function StatusBadge({ status }: { status: QaStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "h-auto rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        statusStyle[status]
      )}
    >
      {status}
    </Badge>
  )
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Button
      type="button"
      variant={active ? "default" : "outline"}
      size="sm"
      aria-pressed={active}
      onClick={onClick}
      className="h-8 rounded-full border-ink px-3.5 text-[13px]"
    >
      {children}
    </Button>
  )
}

function Group({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      <span className="mr-1 text-xs font-bold tracking-[0.08em] text-mute uppercase">
        {label}
      </span>
      {["All", ...options].map((o) => (
        <Chip key={o} active={value === o} onClick={() => onChange(o)}>
          {o}
        </Chip>
      ))}
    </div>
  )
}

export function CaseTable({ cases }: { cases: QaCase[] }) {
  const [status, setStatus] = useState("All")
  const [origin, setOrigin] = useState("All")
  const [tag, setTag] = useState("All")

  const shown = useMemo(
    () =>
      cases.filter(
        (c) =>
          (status === "All" || c.status === status) &&
          (origin === "All" || c.origin.startsWith(origin)) &&
          (tag === "All" || c.tag === tag)
      ),
    [cases, status, origin, tag]
  )

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3">
        <Group
          label="Result"
          value={status}
          options={["Passed", "Failed", "Blocked", "Not Executed"]}
          onChange={setStatus}
        />
        <Group
          label="Origin"
          value={origin}
          options={["AC", "Flag", "Strategy"]}
          onChange={setOrigin}
        />
        <Group
          label="Tag"
          value={tag}
          options={["Real", "Simulated"]}
          onChange={setTag}
        />
      </div>
      <p className="mb-3 text-[13.5px] text-mute" aria-live="polite">
        Showing {shown.length} of {cases.length} cases
      </p>
      <div className="grid grid-cols-[84px_150px_minmax(0,1fr)_96px_120px] gap-4 border-b border-ink px-1 pb-3 text-xs tracking-[0.08em] text-mute uppercase max-[860px]:hidden">
        <span>ID</span>
        <span>Origin · area</span>
        <span>Verify that…</span>
        <span>Tag</span>
        <span>Result</span>
      </div>
      <Accordion>
        {shown.map((c) => (
          <AccordionItem key={c.id} value={c.id} className="border-b border-line">
            <AccordionTrigger
              className={cn(
                "grid grid-cols-[84px_150px_minmax(0,1fr)_96px_120px] items-center gap-4 rounded-none border-0 px-1 py-4 text-base hover:bg-white/55 hover:no-underline aria-expanded:bg-white/55",
                "[&_[data-slot=accordion-trigger-icon]]:hidden",
                "max-[860px]:grid-cols-[1fr_auto] max-[860px]:gap-y-1"
              )}
            >
              <span className="font-heading text-lg font-medium text-ink max-[860px]:col-start-1">
                {c.id}
              </span>
              <span className="text-[12.5px] leading-snug font-normal text-mute max-[860px]:order-3 max-[860px]:col-span-2">
                {c.origin} · {c.area}
              </span>
              <span className="pr-2 text-[15px] leading-snug font-normal text-ink max-[860px]:order-2 max-[860px]:col-span-2">
                Verify that… {c.title}
              </span>
              <span className="text-[12.5px] font-normal text-mute max-[860px]:hidden">
                {c.tag}
              </span>
              <span className="max-[860px]:col-start-2 max-[860px]:row-start-1 max-[860px]:justify-self-end">
                <StatusBadge status={c.status} />
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-8 px-1 pt-2 pb-7 pl-[100px] max-[860px]:grid-cols-1 max-[860px]:pl-1">
                <dl className="grid max-w-[68ch] gap-3 text-[14.5px] leading-relaxed">
                  <div>
                    <dt className="text-xs font-bold tracking-[0.08em] text-mute uppercase">Acceptance criterion</dt>
                    <dd>{criterionFor(c.id)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold tracking-[0.08em] text-mute uppercase">What was seen</dt>
                    <dd>{c.note}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold tracking-[0.08em] text-mute uppercase">Expected result</dt>
                    <dd>{c.expected}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold tracking-[0.08em] text-mute uppercase">Steps</dt>
                    <dd>{c.steps}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold tracking-[0.08em] text-mute uppercase">Technique · type · tag</dt>
                    <dd>
                      {c.technique} · {c.type} · {c.tag}
                    </dd>
                  </div>
                </dl>
                {c.evidence.length > 0 && (
                  <div className="flex gap-3">
                    {c.evidence.slice(0, 3).map((e) => (
                      <Shot key={e.name} mini name={e.name} alt={e.alt} />
                    ))}
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
