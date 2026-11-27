import { Band, Split } from "@/components/site/band"
import { IdeaTag, Fig } from "@/components/site/fix"
import { Reveal } from "@/components/site/reveal"
import { H2, H3, Lead, List, P, Small } from "@/components/site/type"
import {
  ReorderConcept,
  WelcomeConcept,
} from "@/components/phone/screens"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { auditRows, benchmarkRows, heuristics } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Scores() {
  return (
    <Band id="scores">
      <Split even>
        <Reveal>
          <H2>Critique and audit scores.</H2>
        </Reveal>
        <Reveal>
          <Lead>
            A design critique on ten usability heuristics, and an Android audit limited to what a
            screenshot can show. The scores are the reviewers’ judgments, not measurements, and
            neither has been independently reviewed.
          </Lead>
        </Reveal>
      </Split>
      <Split even className="mt-16">
        <Reveal>
          <H3>Design critique · 26 of 40</H3>
          <div className="grid gap-3.5">
            {heuristics.map((h) => (
              <div
                key={h.label}
                className="grid grid-cols-[minmax(0,200px)_1fr_28px] items-center gap-4 text-[15px] max-[560px]:grid-cols-[1fr_1fr_24px]"
              >
                <span>{h.label}</span>
                <span className="relative h-2.5 bg-line" role="img" aria-label={`${h.score} of 4`}>
                  <i
                    className={cn(
                      "absolute inset-y-0 left-0 origin-left motion-safe:animate-grow",
                      h.score === 3 ? "bg-ink" : "bg-amber"
                    )}
                    style={{ width: `${(h.score / 4) * 100}%` }}
                  />
                </span>
                <b className="text-right font-heading text-xl leading-none font-medium">{h.score}</b>
              </div>
            ))}
          </div>
          <Small className="mt-[18px]">
            Acceptable band (20 to 27). Most real apps land between 20 and 32. Weakest spots: no
            reorder, an unexplained disabled Place Order, empty states that differ, and loyalty
            rules that contradict the card. Cognitive load: 4 of 8 checks fail (moderate).
          </Small>
        </Reveal>
        <Reveal>
          <H3>Android audit · screenshots only</H3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dimension</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Basis</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditRows.map((r) => (
                <TableRow key={r[0]}>
                  <TableCell>{r[0]}</TableCell>
                  <TableCell className={r[1].includes("of") ? "font-bold" : ""}>{r[1]}</TableCell>
                  <TableCell className="whitespace-normal">{r[2]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Small className="mt-[18px]">
            Scored subtotal is 3 of 8. No 20-point total is given because three of five dimensions
            weren’t run. Screen-reader labels and 200% text were not run either.
          </Small>
        </Reveal>
      </Split>
    </Band>
  )
}

export function Benchmarks() {
  return (
    <Band id="benchmarks" tone="dark">
      <Split even>
        <Reveal>
          <H2>Competitive analysis.</H2>
        </Reveal>
        <Reveal>
          <Lead className="text-[#f6f2ed]">
            Public store listings and Play Store reviews only. No competitor app was installed or
            walked. “Not found” means no page we read said so, not that the app lacks it.
          </Lead>
        </Reveal>
      </Split>
      <div className="mt-14 text-[#e6e1db] [&_th]:border-[#f1ede8] [&_th]:text-[#f1ede8] [&_tr]:border-[#4a4642]">
        <Table>
          <TableHeader>
            <TableRow>
              {["Area", "Matcha Tokyo (observed)", "ZUS", "Chagee", "Grab"].map((h) => (
                <TableHead key={h}>{h}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {benchmarkRows.map((r) => (
              <TableRow key={r[0]} className="hover:bg-transparent">
                {r.map((c, i) => (
                  <TableCell key={i} className={cn("align-top whitespace-normal", i === 0 && "font-bold")}>
                    {c}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="mt-14 grid grid-cols-4 border-t border-[#4a4642] max-[760px]:grid-cols-2">
        {[
          ["~14%", "ZUS · login or OTP in reviews"],
          ["~30%", "Chagee · login or OTP in reviews"],
          ["~17%", "ZUS · payment problems"],
          ["~12%", "Chagee · payment problems"],
        ].map(([n, l], i) => (
          <div key={l} className={cn("pt-7 pr-6", i > 0 && "border-l border-[#4a4642] pl-6 max-[760px]:odd:border-l-0 max-[760px]:odd:pl-0")}>
            <small className="mb-2.5 block text-xs tracking-[0.08em] text-[#cfc8c0] uppercase">{l}</small>
            <b className="font-heading text-[clamp(32px,3.6vw,48px)] leading-none font-medium text-[#f1ede8]">{n}</b>
          </div>
        ))}
      </div>
      <Small className="mt-6 text-[#cfc8c0]">
        Rough keyword counts on Google’s “most relevant” order (220 and 300 reviews), several
        countries, not a random sample. Read on 26 Nov 2026.
      </Small>
    </Band>
  )
}

export function Ideas() {
  return (
    <Band id="ideas">
      <Split>
        <Reveal>
          <H2>Two ideas worth testing.</H2>
          <IdeaTag />
          <P>
            <b>B1 · Welcome reward.</b> ZUS and Chagee both state a first-order offer. Show a
            reward on the welcome screens and again at checkout. The offer is a business decision;
            the screen shows a placeholder.
          </P>
          <P>
            <b>B2 · One-tap reorder.</b> One review each suggests reorder exists at ZUS and Chagee,
            and one warns it ignored the user’s current store. So the card re-checks the store and
            availability before adding anything.
          </P>
          <List className="mt-4">
            <li>Neither idea has been tested with users.</li>
            <li>
              Also on the list: a basket add-on prompt (B3), a minimum-spend voucher (B4), a
              monthly drink pass (B5) and a stamp card (B6).
            </li>
          </List>
        </Reveal>
        <Reveal className="flex flex-wrap items-start gap-x-8 gap-y-10">
          <Fig cap="B1 · Welcome" tag="Concept">
            <WelcomeConcept />
          </Fig>
          <Fig cap="B2 · Reorder" tag="Concept">
            <ReorderConcept />
          </Fig>
        </Reveal>
      </Split>
    </Band>
  )
}

export function Limits() {
  return (
    <Band id="limits" tone="alt">
      <Split even>
        <Reveal>
          <H2>What this doesn’t cover.</H2>
          <List className="mt-5">
            <li>
              One emulator, one test account, one staging build. Some findings may be test data:
              the “Unavailable” store, the 10-leaves distance and the zero leaves after a completed
              order.
            </li>
            <li>
              The technical lens ran from screenshots only: contrast and visible tap size were
              measured; large-text behaviour, screen-reader labels, dark theme, tablet and
              performance were not run.
            </li>
            <li>
              Not opened: other menu categories, vouchers, scheduled pickup, Payment Methods, FAQ,
              Support, Settings, About. Delivery is “Coming Soon”.
            </li>
            <li>
              The auditor placed no order. A teammate placed order #2580; what “Pick Up Order” does
              is unknown.
            </li>
            <li>
              An earlier build of the same version refused to run with developer options on. A test
              build without that check would help QA.
            </li>
            <li>
              Redesigned screens are proposals drawn in the app’s own look; none has been tested
              with users.
            </li>
          </List>
        </Reveal>
        <Reveal>
          <H2>Suggested next.</H2>
          <List className="mt-5">
            <li>
              Confirm with the team: the earn rule for wallet orders, the 91-leaf tier start, and
              why Parqal shows nothing orderable.
            </li>
            <li>
              Build the quick wins first: A13, A2, A3, A9, A11, C1, C2, C3. All score 2.0 at effort
              1; C1 and C2 are likely one token change.
            </li>
            <li>Pick one idea to test with real customers before building: B1 or B2.</li>
            <li>Run the technical checks and the unopened screens in a second pass.</li>
          </List>
        </Reveal>
      </Split>
    </Band>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-ink py-12 pb-16">
      <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-8 px-[clamp(20px,5vw,72px)]">
        <Small>
          An audit of the Android staging build 1.7.47, one emulator and one test account. Findings
          are tagged by how sure we are; ideas are not validated; screens are proposals drawn in
          the app’s own look.
        </Small>
        <Small>Click any evidence screenshot to enlarge it.</Small>
      </div>
    </footer>
  )
}
