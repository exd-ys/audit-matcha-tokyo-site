import { Fixes } from "@/components/sections/fixes"
import { Findings } from "@/components/sections/findings"
import { Hero, Overview } from "@/components/sections/hero-overview"
import {
  Benchmarks,
  Footer,
  Ideas,
  Limits,
  Scores,
} from "@/components/sections/rest"
import { Header } from "@/components/site/header"
import { nav } from "@/lib/data"

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="absolute -left-[999px] top-2 z-40 bg-ink px-3.5 py-2 text-white focus:left-2"
      >
        Skip to content
      </a>
      <Header items={nav} cross={{ href: "/qa-audit", label: "QA audit" }} />
      <main id="main">
        <Hero />
        <Overview />
        <Findings />
        <Scores />
        <Fixes />
        <Benchmarks />
        <Ideas />
        <Limits />
      </main>
      <Footer />
    </>
  )
}
