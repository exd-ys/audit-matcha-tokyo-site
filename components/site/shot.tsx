"use client"

import Image from "next/image"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

/** An evidence screenshot that opens larger in a dialog. `name` is the file name in /public/evidence, without extension. */
export function Shot({
  name,
  alt,
  mini,
  className,
}: {
  name: string
  alt: string
  mini?: boolean
  className?: string
}) {
  const src = `/evidence/${name}.png`
  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            aria-label={`Enlarge: ${alt}`}
            className={cn(
              "relative block cursor-zoom-in overflow-hidden border border-line bg-white transition-colors hover:border-ink",
              mini
                ? "aspect-[900/1500] w-[100px]"
                : "aspect-[900/1760] w-[260px] max-w-full",
              className
            )}
          />
        }
      >
        <Image
          src={src}
          alt={alt}
          width={900}
          height={2000}
          sizes={mini ? "100px" : "260px"}
          className="h-auto w-full"
        />
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] w-auto max-w-[min(92vw,460px)] gap-2 overflow-auto bg-white p-2 sm:max-w-[min(92vw,460px)]">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <DialogDescription className="sr-only">
          Evidence screenshot from the staging app
        </DialogDescription>
        <Image
          src={src}
          alt={alt}
          width={900}
          height={2000}
          sizes="460px"
          className="h-auto w-full"
        />
      </DialogContent>
    </Dialog>
  )
}
