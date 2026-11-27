import { Band, Split } from "@/components/site/band"
import { Reveal } from "@/components/site/reveal"
import { Shot } from "@/components/site/shot"
import { H2, H3, Lead, P } from "@/components/site/type"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { findings, type Finding } from "@/lib/data"
import { cn } from "@/lib/utils"

function Seg({ v, label, eff }: { v: number; label: string; eff?: boolean }) {
  return (
    <span
      role="img"
      aria-label={`${label} ${v} of 3`}
      className="flex items-center gap-1 max-[860px]:inline-flex"
    >
      {[1, 2, 3].map((i) => (
        <i
          key={i}
          className={cn(
            "h-2 w-[22px] bg-line",
            i <= v && (eff ? "bg-tea-d" : "bg-ink")
          )}
        />
      ))}
      <b className="ml-1.5 text-[12.5px] font-semibold text-mute">{v}</b>
    </span>
  )
}

function Row({ f }: { f: Finding }) {
  return (
    <AccordionItem value={f.id + f.rank} className="border-b border-line">
      <AccordionTrigger
        className={cn(
          "grid grid-cols-[48px_76px_minmax(0,1fr)_104px_104px_64px] items-center gap-[18px] rounded-none border-0 px-1 py-5 text-base hover:bg-white/55 hover:no-underline aria-expanded:bg-white/55",
          "[&_[data-slot=accordion-trigger-icon]]:hidden",
          "max-[860px]:grid-cols-[36px_1fr_52px] max-[860px]:gap-x-3 max-[860px]:gap-y-1.5"
        )}
      >
        <span className="font-heading text-2xl leading-none font-normal text-ink max-[860px]:row-span-3">
          {f.rank}
        </span>
        <span className="text-[12.5px] font-normal tracking-[0.05em] text-mute max-[860px]:col-start-2 max-[860px]:row-start-2">
          {f.id}
        </span>
        <span className="pr-3 text-base leading-snug font-normal text-ink max-[860px]:col-start-2 max-[860px]:row-start-1">
          {f.title}
        </span>
        <span className="max-[860px]:col-start-2 max-[860px]:row-start-3">
          <Seg v={f.impact} label="Impact" />
        </span>
        <span className="max-[860px]:hidden">
          <Seg v={f.effort} label="Effort" eff />
        </span>
        <span className="text-right font-heading text-2xl leading-none font-normal text-ink max-[860px]:col-start-3 max-[860px]:row-span-3 max-[860px]:row-start-1">
          {f.score}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <div className="grid grid-cols-[minmax(0,1fr)_120px] gap-8 px-1 pt-2.5 pb-7 pl-[142px] max-[860px]:grid-cols-1 max-[860px]:pl-1">
          <p className="max-w-[62ch] text-[15px] leading-[1.7]">
            {f.body}{" "}
            <span className="text-mute">
              Effort {f.effort} of 3.
            </span>
          </p>
          {f.img && <Shot mini name={f.img.src} alt={f.img.alt} />}
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}

export function Findings() {
  return (
    <Band id="findings" tone="alt">
      <Split even>
        <Reveal>
          <H2>Ranked findings.</H2>
        </Reveal>
        <Reveal>
          <Lead>
            Twenty-two things seen in the app, highest score first. Open a row for what we saw and
            the screenshot.
          </Lead>
        </Reveal>
      </Split>

      <div className="mt-14">
        <div className="grid grid-cols-[48px_76px_minmax(0,1fr)_104px_104px_64px] gap-[18px] border-b border-ink px-1 pb-3 text-xs tracking-[0.08em] text-mute uppercase max-[860px]:hidden">
          <span>#</span>
          <span>ID</span>
          <span>Finding</span>
          <span>Impact</span>
          <span>Effort</span>
          <span className="text-right">Score</span>
        </div>
        <Accordion>
          {findings.map((f) => (
            <Row key={f.id + f.rank} f={f} />
          ))}
        </Accordion>
      </div>

      <div className="mt-16 border-t border-ink pt-5">
        <Split even>
          <div>
            <H3>How to read the scores.</H3>
            <P>
              Score is impact divided by effort: higher means more value for less work. Ties break
              by impact, then by how directly the problem touches a goal, then by confidence. These
              are the auditor’s estimates, not measurements.
            </P>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead />
                <TableHead>1</TableHead>
                <TableHead>2</TableHead>
                <TableHead>3</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-bold">Impact</TableCell>
                <TableCell className="whitespace-normal">Small or cosmetic</TableCell>
                <TableCell className="whitespace-normal">Weakens a goal or trust</TableCell>
                <TableCell className="whitespace-normal">
                  Can stop an order, a first visit or a loyalty benefit
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold">Effort</TableCell>
                <TableCell className="whitespace-normal">Copy or label</TableCell>
                <TableCell className="whitespace-normal">One screen, or a flow beyond it</TableCell>
                <TableCell className="whitespace-normal">New options or data; needs the team</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Split>
      </div>
    </Band>
  )
}
