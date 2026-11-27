import { cn } from "@/lib/utils"

type P<T extends keyof React.JSX.IntrinsicElements> =
  React.JSX.IntrinsicElements[T]

export function H1({ className, ...p }: P<"h1">) {
  return (
    <h1
      className={cn(
        "font-heading text-[clamp(38px,6vw,76px)] leading-[1.02] font-medium tracking-[0.015em] text-balance uppercase",
        className
      )}
      {...p}
    />
  )
}

export function H2({ className, ...p }: P<"h2">) {
  return (
    <h2
      className={cn(
        "mb-6 font-heading text-[clamp(26px,3.2vw,44px)] leading-[1.1] font-medium tracking-[0.02em] text-balance text-ink uppercase",
        className
      )}
      {...p}
    />
  )
}

export function H3({ className, ...p }: P<"h3">) {
  return (
    <h3
      className={cn(
        "mb-3.5 font-heading text-[clamp(18px,1.7vw,22px)] leading-tight font-medium tracking-[0.03em] text-balance uppercase",
        className
      )}
      {...p}
    />
  )
}

export function Lead({ className, ...p }: P<"p">) {
  return (
    <p
      className={cn(
        "max-w-[56ch] text-[clamp(18px,1.6vw,21px)] leading-[1.6]",
        className
      )}
      {...p}
    />
  )
}

export function P({ className, ...p }: P<"p">) {
  return (
    <p
      className={cn("max-w-[66ch] leading-[1.7] [&+&]:mt-4", className)}
      {...p}
    />
  )
}

export function Small({ className, ...p }: P<"p">) {
  return (
    <p
      className={cn("max-w-[66ch] text-[13.5px] leading-relaxed text-mute", className)}
      {...p}
    />
  )
}

export function List({ className, ...p }: P<"ul">) {
  return (
    <ul
      className={cn(
        "flex max-w-[66ch] list-disc flex-col gap-2.5 pl-5 leading-[1.7]",
        className
      )}
      {...p}
    />
  )
}
