import { Band, Split } from "@/components/site/band"
import { Reveal } from "@/components/site/reveal"
import { Shot } from "@/components/site/shot"
import { H1, H2, H3, Lead, List, P, Small } from "@/components/site/type"
import { Separator } from "@/components/ui/separator"

export function Hero() {
  return (
    <section
      id="top"
      className="overflow-hidden bg-[radial-gradient(120%_100%_at_90%_0%,#5d6f3b_0%,#2a2f22_48%,#121310_100%)] pt-[clamp(72px,9vw,120px)] text-[#f6f2ed]"
    >
      <div className="mx-auto max-w-[1400px] px-[clamp(20px,5vw,72px)]">
        <div className="grid grid-cols-[7fr_5fr] items-end gap-12 max-[900px]:grid-cols-1">
          <div>
            <H1 className="text-[#f1ede8]">The app, audited.</H1>
            <Lead className="mt-7 text-[#f6f2ed]">
              An experience and value audit of The Matcha Tokyo ordering app: what holds back
              repeat orders, bigger orders, loyalty and wallet use, and first orders, with
              redesigned screens and ideas to add.
            </Lead>
          </div>
          <div className="flex items-end justify-end gap-5 max-[900px]:justify-start">
            <Shot name="13-home" alt="Home screen of the staging app" className="w-[min(220px,40%)] border-[#4a4642]" />
            <Shot
              name="37-loyalty-program"
              alt="Loyalty card showing 0 leaves and 10 leaves away"
              className="-mb-[60px] w-[min(220px,40%)] border-[#4a4642]"
            />
          </div>
        </div>
        <div className="relative z-10 mt-[clamp(40px,6vw,72px)] flex flex-wrap gap-x-10 gap-y-3 border-t border-[#4a4642] pt-7 pb-[clamp(40px,5vw,64px)] text-sm">
          {[
            ["22", "findings in the app"],
            ["11", "redesigned screens"],
            ["6", "ideas, not validated"],
            ["3", "apps benchmarked"],
          ].map(([n, l]) => (
            <div key={l}>
              <b className="block font-heading text-[30px] leading-none font-medium text-[#f1ede8]">
                {n}
              </b>
              {l}
            </div>
          ))}
          <div className="ml-auto self-end max-[760px]:ml-0">
            Android staging 1.7.47
            <br />
            November 2026
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ n, l, first }: { n: string; l: string; first?: boolean }) {
  return (
    <div className={`pt-7 pr-6 ${first ? "" : "border-l border-ink pl-6 max-[760px]:odd:border-l-0 max-[760px]:odd:pl-0"}`}>
      <small className="mb-2.5 block text-xs tracking-[0.08em] text-mute uppercase">{l}</small>
      <b className="font-heading text-[clamp(32px,3.6vw,48px)] leading-none font-medium text-ink">
        {n}
      </b>
    </div>
  )
}

export function Overview() {
  return (
    <Band id="overview">
      <Split>
        <Reveal>
          <H2>Where the app stands.</H2>
          <Lead>
            The basics are sound. The gaps sit where your four goals are decided: paying,
            collecting, signing in, and the loyalty card.
          </Lead>
        </Reveal>
        <Reveal>
          <List>
            <li>
              <b>Loyalty does not show itself.</b> No leaves-earned line at checkout or on the
              order, a card that contradicts its own rules, and a completed wallet order that
              earned no leaves.
            </li>
            <li>
              <b>The wallet has no nudge.</b> It was offered at ₱0.00 like any option, with no way
              to top up from there.
            </li>
            <li>
              <b>Repeat visits cost as much as the first.</b> Seven taps to checkout, and the
              first four repeat.
            </li>
            <li>
              <b>New users can be stopped early.</b> The guest path ends at a location screen with
              no skip.
            </li>
            <li>
              <b>Small things add up.</b> Grey and green text below the contrast needed to read
              comfortably, and quantity buttons half the recommended touch size.
            </li>
          </List>
          <Separator className="my-10 bg-ink" />
          <H3 className="text-[22px]">How we did it</H3>
          <P>
            We walked the Android staging app on an emulator the way a new customer would, from the
            welcome screens to checkout, then the loyalty card, wallet and a completed order. We
            read the public listings and reviews of ZUS, Chagee and Grab for ideas. A design
            critique and a screenshot audit added the technical findings.
          </P>
          <Small className="mt-4">
            Every finding is tagged Observed, Likely or Speculative. Ideas are labelled “idea, not
            validated”. Impact and effort are the auditor’s 1 to 3 estimates. Staging build, one
            emulator, one test account; nothing was bought and the auditor placed no order.
          </Small>
        </Reveal>
      </Split>
      <div className="mt-14 grid grid-cols-4 border-t border-ink max-[760px]:grid-cols-2">
        <Stat first n="7" l="Taps to checkout" />
        <Stat n="0" l="Leaves for a ₱195 order" />
        <Stat n="1 of 3" l="Empty states with an action" />
        <Stat n="0 of 2" l="Store lists that agree" />
      </div>
    </Band>
  )
}
