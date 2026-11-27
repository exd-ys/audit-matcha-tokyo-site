import { cn } from "@/lib/utils"

/* Building blocks for the proposed screens. They imitate the app's own look (read from its screenshots). */

type Div = React.ComponentProps<"div">

export function Phone({
  dashed,
  stamp,
  className,
  children,
}: {
  dashed?: boolean
  stamp?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-[900/1760] w-[230px] flex-col overflow-hidden border border-ink bg-white font-app text-[10.5px] leading-[1.4] text-app [zoom:1.13]",
        dashed && "outline-[1.5px] -outline-offset-[5px] outline-amber outline-dashed",
        className
      )}
    >
      {stamp && (
        <span className="absolute top-6 right-2 z-10 bg-amber px-1.5 py-0.5 text-[8px] tracking-[0.06em] text-white uppercase">
          Idea, not validated
        </span>
      )}
      <div className="h-5 shrink-0" />
      {children}
    </div>
  )
}

export function Hd({
  back,
  className,
  children,
}: {
  back?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 pt-0.5 pb-2 text-[17px] uppercase",
        className
      )}
    >
      {back && (
        <i className="mr-1 size-2 shrink-0 rotate-45 border-b-[1.6px] border-l-[1.6px] border-[#555]" />
      )}
      {children}
    </div>
  )
}

export function Body({
  center,
  className,
  ...p
}: Div & { center?: boolean }) {
  return (
    <div
      className={cn(
        "flex-1 overflow-hidden px-3",
        center && "text-center [&_p]:mx-auto [&_p]:max-w-none [&_p]:text-[10.5px] [&_p]:leading-[1.45] [&_p]:text-[#555]",
        className
      )}
      {...p}
    />
  )
}

export function H6({ className, ...p }: Div) {
  return <div className={cn("mt-3 mb-1.5 text-[12.5px]", className)} {...p} />
}

export function Ic({ className }: { className?: string }) {
  return <div className={cn("size-[22px] shrink-0 rounded-full bg-mint", className)} />
}

export function Box({
  sel,
  dim,
  className,
  children,
}: {
  sel?: boolean
  dim?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "mb-1.5 flex items-center gap-2 border border-[#e0e0e0] px-[9px] py-2",
        sel && "border-tea bg-mint",
        dim && "opacity-60",
        className
      )}
    >
      {children}
    </div>
  )
}

export function Sub({ className, ...p }: React.ComponentProps<"small">) {
  return <small className={cn("block text-[9.5px] text-[#666]", className)} {...p} />
}

export function Btn({
  kind = "primary",
  className,
  ...p
}: Div & { kind?: "primary" | "ghost" | "off" }) {
  return (
    <div
      className={cn(
        "m-3 mt-2 mb-2 px-1.5 py-2.5 text-center text-[11px] tracking-[0.03em]",
        kind === "primary" && "bg-tea-d text-white",
        kind === "ghost" && "border border-tea-d bg-white text-tea-d",
        kind === "off" && "bg-[#e6e6e6] text-[#555]",
        className
      )}
      {...p}
    />
  )
}

export function Earn({ className, ...p }: Div) {
  return (
    <div
      className={cn(
        "mt-2 flex items-start gap-1.5 border border-[#b9cf91] bg-mint px-[9px] py-[7px] text-[10px] leading-[1.35]",
        className
      )}
      {...p}
    />
  )
}

export function Warn({ className, ...p }: Div) {
  return (
    <div
      className={cn(
        "mt-[3px] border border-[#e3c88f] bg-[#faf3e6] px-2 py-1.5 text-[9.5px] leading-[1.35]",
        className
      )}
      {...p}
    />
  )
}

export function Ill({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto mt-5 mb-2.5 h-[92px] w-[130px] bg-[linear-gradient(var(--color-tea),var(--color-tea)),linear-gradient(180deg,var(--color-mint),#dfe9cf)] bg-[length:100%_6px,100%_100%] bg-[position:bottom,center] bg-no-repeat",
        "before:absolute before:top-5 before:left-[46px] before:h-[52px] before:w-[34px] before:rounded-b-[10px] before:border-[3px] before:border-t-0 before:border-tea before:content-['']",
        className
      )}
    />
  )
}

export function Tabs({ a, b }: { a: string; b: string }) {
  return (
    <div className="mb-1 flex h-6 text-[10px]">
      <span className="flex flex-1 items-center justify-center bg-app text-white">{a}</span>
      <span className="flex flex-1 items-center justify-center bg-[#f4f4f4]">{b}</span>
    </div>
  )
}

export function NavBar({ on }: { on: "HOME" | "ORDERS" }) {
  return (
    <div className="flex shrink-0 border-t border-[#eee]">
      {["HOME", "MENU", "ORDERS", "STORES", "ACCOUNT"].map((n) => (
        <span
          key={n}
          className={cn(
            "flex-1 pt-[7px] pb-1.5 text-center text-[7.5px] tracking-[0.04em] text-[#666]",
            n === on && "bg-tea-d text-white"
          )}
        >
          {n}
        </span>
      ))}
    </div>
  )
}

export function LoyaltyCard({
  label,
  big,
  children,
}: {
  label: string
  big: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="mt-1.5 mb-2 rounded-[0_18px_0_22px] bg-app p-3 text-white">
      <div className="flex items-start justify-between">
        <div>
          {label}
          <div className="text-[22px] leading-[1.1]">{big}</div>
        </div>
        <span className="rounded-xl bg-tea-d px-[9px] py-[3px] text-[9.5px]">
          Matcha Baby
        </span>
      </div>
      <div className="my-3 mb-[7px] h-[5px] overflow-hidden rounded-[3px] bg-[#6a6b6b]">
        <i className="block h-full w-[4%] bg-[#a9c777]" />
      </div>
      {children}
    </div>
  )
}

export function Leaf() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="#a9c777"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mr-1 inline align-[-2px]"
    >
      <path d="M3 13C3 7 7 3 13 3c0 6-4 10-10 10z" />
      <path d="M3 13 9 7" />
    </svg>
  )
}

export function Check() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="#4f6b2a"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-px shrink-0"
    >
      <path d="M2 6.5 5 9.5 10 3" />
    </svg>
  )
}
