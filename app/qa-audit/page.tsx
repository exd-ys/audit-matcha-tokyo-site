import type { Metadata } from "next"

import { CaseTable, StatusBadge } from "@/components/qa/case-table"
import { Footer } from "@/components/sections/rest"
import { Band, Split } from "@/components/site/band"
import { Header } from "@/components/site/header"
import { Reveal } from "@/components/site/reveal"
import { H1, H2, H3, Lead, List, Small } from "@/components/site/type"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { qaCases } from "@/lib/qa-cases"
import { criteria, newlySeen, notTestable, qaNav, retests, traceability } from "@/lib/qa-extra"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Matcha Tokyo QA audit",
  description:
    "A second audit of The Matcha Tokyo staging app run with test cases written first: 54 cases, results, re-tests of earlier findings and what could not be tested.",
}

function count(status: string, origin?: string) {
  return qaCases.filter(
    (c) => c.status === status && (!origin || c.origin.startsWith(origin))
  ).length
}

export default function QaAuditPage() {
  const total = qaCases.length
  const passed = count("Passed")
  const failed = count("Failed")
  const blocked = count("Blocked")
  const notRun = count("Not Executed")
  const run = total - blocked - notRun
  const origins = ["AC", "Flag", "Strategy"].map((o) => {
    const all = qaCases.filter((c) => c.origin.startsWith(o))
    const p = all.filter((c) => c.status === "Passed").length
    const r = all.filter((c) => c.status === "Passed" || c.status === "Failed").length
    return { o, n: all.length, p, f: all.filter((c) => c.status === "Failed").length, r }
  })

  return (
    <>
      <a
        href="#main"
        className="absolute -left-[999px] top-2 z-40 bg-ink px-3.5 py-2 text-white focus:left-2"
      >
        Skip to content
      </a>
      <Header items={qaNav} cross={{ href: "/", label: "Case study" }} />
      <main id="main">
        <section
          id="top"
          className="bg-[radial-gradient(120%_100%_at_90%_0%,#5d6f3b_0%,#2a2f22_48%,#121310_100%)] py-[clamp(72px,9vw,120px)] text-[#f6f2ed]"
        >
          <div className="mx-auto max-w-[1400px] px-[clamp(20px,5vw,72px)]">
            <H1 className="text-[#f1ede8]">The app, tested.</H1>
            <Lead className="mt-7 text-[#f6f2ed]">
              A second pass on The Matcha Tokyo staging app (Android 1.7.47), run the way a QA team
              would: 54 test cases written before the app was opened, each with an origin, a
              technique and a Real or Simulated tag, then run on the emulator without buying anything.
            </Lead>
          </div>
        </section>

        <Band id="summary">
          <Split>
            <Reveal>
              <H2>What the run found.</H2>
              <Lead>
                Where the app states a rule, it mostly keeps it. The failures cluster in the loyalty
                promise, getting past the location screen, the Back key, empty and blank screens,
                and small controls.
              </Lead>
            </Reveal>
            <Reveal>
              <div className="grid grid-cols-4 border-t border-ink max-[760px]:grid-cols-2">
                {[
                  ["Passed", passed],
                  ["Failed", failed],
                  ["Blocked", blocked],
                  ["Not run", notRun],
                ].map(([l, n], i) => (
                  <div
                    key={l as string}
                    className={cn(
                      "pt-6 pr-6",
                      i > 0 && "border-l border-ink pl-6 max-[760px]:odd:border-l-0 max-[760px]:odd:pl-0"
                    )}
                  >
                    <small className="mb-2 block text-xs tracking-[0.08em] text-mute uppercase">{l}</small>
                    <b className="font-heading text-[clamp(32px,3.6vw,48px)] leading-none font-medium text-ink">
                      {n}
                    </b>
                  </div>
                ))}
              </div>
              <Small className="mt-5">
                Total {total}. Pass rate {Math.round((passed / run) * 100)}% of the {run} cases run.
                Read the per-origin rates below; the total mixes three kinds of case.
              </Small>
              <Table className="mt-6">
                <TableHeader>
                  <TableRow>
                    <TableHead>Origin</TableHead>
                    <TableHead>Cases</TableHead>
                    <TableHead>Passed</TableHead>
                    <TableHead>Failed</TableHead>
                    <TableHead>What it checks</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    ["AC", "Rules the app states or ordinary behaviour"],
                    ["Flag", "Re-tests of first-pass findings"],
                    ["Strategy", "Technique-driven and technical checks"],
                  ].map(([o, what]) => {
                    const r = origins.find((x) => x.o === o)!
                    return (
                      <TableRow key={o}>
                        <TableCell className="font-bold">[{o}]</TableCell>
                        <TableCell>{r.n}</TableCell>
                        <TableCell>{r.p}</TableCell>
                        <TableCell>{r.f}</TableCell>
                        <TableCell className="whitespace-normal">{what}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </Reveal>
          </Split>
          <div className="mt-16 border-t border-ink pt-5">
            <Split even>
              <div>
                <H3>How the QA rules were applied.</H3>
                <List>
                  <li>Cases were written and saved before the app was started on the emulator.</li>
                  <li>Each rule (AC) has 1 happy, 1 to 3 failure and 1 to 2 edge cases, with gaps shown in Coverage.</li>
                  <li>Every title starts “Verify that…” and every case has one expected result and a named technique.</li>
                </List>
              </div>
              <div>
                <H3>How to read the labels.</H3>
                <List>
                  <li><b>[AC]</b> traces to a stated rule or to the auditor’s expectation of ordinary behaviour (see Coverage).</li>
                  <li><b>[Flag]</b> re-tests a finding from the first pass. <b>[Strategy]</b> comes from a technique or technical threshold.</li>
                  <li><b>Real</b> was seen on the emulator app. <b>Simulated</b> needed a state I created (fake location, font scale, rotation).</li>
                </List>
              </div>
            </Split>
          </div>
        </Band>

        <Band id="criteria">
          <Split even>
            <Reveal>
              <H2>Acceptance criteria.</H2>
            </Reveal>
            <Reveal>
              <Lead>
                The app has no written acceptance criteria, so these twelve were derived and written as Given, When, Then scenarios. Six are
                rules the app states on its own screens (quoted below). Six are my expectation of
                ordinary behaviour, marked as such. Every case points to one of them.
              </Lead>
            </Reveal>
          </Split>
          <div className="mt-12 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Given · When · Then</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Where it comes from</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {criteria.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-bold">{c.id}</TableCell>
                    <TableCell className="min-w-[320px] max-w-[56ch] whitespace-normal">
                      <p className="mb-1.5"><b className="mr-1.5 text-xs tracking-[0.08em] text-mute uppercase">Given</b>{c.given}</p>
                      <p className="mb-1.5"><b className="mr-1.5 text-xs tracking-[0.08em] text-mute uppercase">When</b>{c.when}</p>
                      <p><b className="mr-1.5 text-xs tracking-[0.08em] text-mute uppercase">Then</b>{c.then}</p>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-0.5 text-xs font-bold whitespace-nowrap",
                          c.source === "stated"
                            ? "border-tea-d bg-mint text-tea-d"
                            : "border-amber bg-[#f7eee3] text-amber"
                        )}
                      >
                        {c.source === "stated" ? "Stated by the app" : "Auditor’s expectation"}
                      </span>
                    </TableCell>
                    <TableCell className="min-w-[260px] max-w-[52ch] whitespace-normal">{c.where}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <Small className="mt-5">
            Cases tagged [Flag] re-test a first-pass finding and are filed under the nearest
            criterion. Cases tagged [Strategy] (TC-47 to TC-54) check technique-driven or technical
            thresholds and have no criterion.
          </Small>
        </Band>

        <Band id="cases" tone="alt">
          <Split even>
            <Reveal>
              <H2>Test cases.</H2>
            </Reveal>
            <Reveal>
              <Lead>
                All 54 cases with their results. Open a row for the steps, the expected result, what
                was seen and the screenshots.
              </Lead>
            </Reveal>
          </Split>
          <div className="mt-12">
            <CaseTable cases={qaCases} />
          </div>
        </Band>

        <Band id="retests">
          <Split even>
            <Reveal>
              <H2>Re-tests of earlier findings.</H2>
            </Reveal>
            <Reveal>
              <Lead>
                Ten findings from the first pass, checked again from a clean install. Most still
                reproduce; two narrowed.
              </Lead>
            </Reveal>
          </Split>
          <div className="mt-12 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Finding</TableHead>
                  <TableHead>Cases</TableHead>
                  <TableHead>Now</TableHead>
                  <TableHead>What was seen</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {retests.map((r) => (
                  <TableRow key={r.finding}>
                    <TableCell className="min-w-[220px] whitespace-normal font-bold">{r.finding}</TableCell>
                    <TableCell className="whitespace-nowrap">{r.cases}</TableCell>
                    <TableCell>
                      <StatusBadge
                        status={
                          r.result === "Reproduced"
                            ? "Failed"
                            : r.result === "Narrowed"
                              ? "Blocked"
                              : "Not Executed"
                        }
                      />
                      <span className="mt-1 block text-xs text-mute">{r.result}</span>
                    </TableCell>
                    <TableCell className="max-w-[60ch] whitespace-normal">{r.note}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-20">
            <H3>Newly seen in this pass.</H3>
            <div className="mt-6 grid grid-cols-3 gap-x-12 gap-y-10 max-[900px]:grid-cols-1">
              {newlySeen.map((n) => (
                <div key={n.title} className="border-t border-ink pt-4">
                  <h4 className="mb-2 font-sans text-base leading-snug font-bold text-ink">{n.title}</h4>
                  <p className="text-[14.5px] leading-relaxed">{n.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Band>

        <Band id="coverage" tone="alt">
          <Split even>
            <Reveal>
              <H2>Coverage.</H2>
            </Reveal>
            <Reveal>
              <Lead>
                One row per rule. “Gap” means no case of that kind was written, with the reason
                below. Rules marked “auditor” are my expectation of ordinary behaviour, not text the
                app states.
              </Lead>
            </Reveal>
          </Split>
          <div className="mt-12 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  {["AC", "Rule", "Happy", "Fail", "Edge", "Source"].map((h) => (
                    <TableHead key={h}>{h}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {traceability.map((r) => (
                  <TableRow key={r[0]}>
                    {r.map((c, i) => (
                      <TableCell
                        key={i}
                        className={cn(
                          "whitespace-normal",
                          i === 0 && "font-bold",
                          c === "gap" && "font-bold text-amber"
                        )}
                      >
                        {c}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <Small className="mt-5">
            Gaps: AC-6 has no edge case (rounding needs new paid orders). AC-8 has no failure case
            (a low balance needs money moved). AC-11 has no failure case (needs a notification to be
            sent). AC-12 are read-only screens with nothing to break without changing data.
          </Small>
        </Band>

        <Band id="limits">
          <Split even>
            <Reveal>
              <H2>Not testable here.</H2>
              <List className="mt-5">
                {notTestable.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </List>
            </Reveal>
            <Reveal>
              <H2>Read this with care.</H2>
              <List className="mt-5">
                <li>One emulator, one test account, one staging build. Some results may be test data.</li>
                <li>
                  Order #2589 was placed by someone other than the auditor; who is not recorded.
                  Nothing was bought or paid in this pass.
                </li>
                <li>Tap-target sizes are element bounds, not proven hit areas. Contrast values come from five sampled pairs on one screen, matching the first pass.</li>
                <li>Cold start measured 5.9 to 6.0 s with <code>am start -W</code>; emulator timing isn’t representative, so TC-51 is not scored.</li>
                <li>Wallet screens show the account holder’s name, so no capture of them is kept.</li>
                <li>This page has been reviewed once by a separate agent; its corrections are applied. It has not been reviewed by the Matcha Tokyo team.</li>
              </List>
            </Reveal>
          </Split>
        </Band>
      </main>
      <Footer />
    </>
  )
}
