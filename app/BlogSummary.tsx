import React from "react"
import { useTranslations } from "next-intl"
import { RetroBadge } from "./components/system/RetroBadge"
import { RetroStatCard } from "./components/system/RetroStatCard"

interface Props {
  total: number
  webDev: number
  ai: number
  nonTech: number
}

const BlogSummary = ({ total, webDev, ai, nonTech }: Props) => {
  const t = useTranslations("home")

  return (
    <div className="flex min-w-0 flex-row gap-1.5 sm:gap-2 md:gap-4">
      <RetroStatCard
        typography="plain"
        className="!shadow-none cursor-pointer rounded-xl transition-[transform,border-color] duration-200 hover:z-10 hover:scale-[1.015] hover:!border-[#fcc31e] focus-within:!border-[#fcc31e] motion-reduce:hover:scale-100 min-h-[7.5rem] min-w-0 basis-0 flex-1 px-2 py-3 sm:min-h-[8rem] sm:px-3 sm:py-4 md:min-h-[9rem] md:px-4 md:py-5"
        label={t("webDev")}
        value={webDev}
        hint={
          <RetroBadge
            typography="plain"
            tone="primary"
            className="hero-interactive origin-center mt-1 max-w-full justify-center rounded-xl px-1 text-[8px] tracking-[0.02em] transition-[transform,background-color,border-color,color] hover:scale-[1.03] hover:border-primary/70 hover:bg-primary/[0.09] hover:text-foreground active:scale-[1.08] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:px-1.5 sm:text-[9px] md:px-2.5 md:text-[10px]"
          >
            Articles
          </RetroBadge>
        }
      />
      <RetroStatCard
        typography="plain"
        className="!shadow-none cursor-pointer rounded-xl transition-[transform,border-color] duration-200 hover:z-10 hover:scale-[1.015] hover:!border-[#fcc31e] focus-within:!border-[#fcc31e] motion-reduce:hover:scale-100 min-h-[7.5rem] min-w-0 basis-0 flex-1 px-2 py-3 sm:min-h-[8rem] sm:px-3 sm:py-4 md:min-h-[9rem] md:px-4 md:py-5"
        label={t("ai")}
        value={ai}
        hint={
          <RetroBadge
            typography="plain"
            tone="amber"
            className="hero-interactive origin-center mt-1 max-w-full justify-center rounded-xl px-1 text-[8px] tracking-[0.02em] transition-[transform,background-color,border-color,color] hover:scale-[1.03] hover:bg-[hsl(var(--signal-amber)/0.2)] hover:text-foreground active:scale-[1.08] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:px-1.5 sm:text-[9px] md:px-2.5 md:text-[10px]"
          >
            WIP
          </RetroBadge>
        }
      />
      <RetroStatCard
        typography="plain"
        className="!shadow-none cursor-pointer rounded-xl transition-[transform,border-color] duration-200 hover:z-10 hover:scale-[1.015] hover:!border-[#fcc31e] focus-within:!border-[#fcc31e] motion-reduce:hover:scale-100 min-h-[7.5rem] min-w-0 basis-0 flex-1 px-2 py-3 sm:min-h-[8rem] sm:px-3 sm:py-4 md:min-h-[9rem] md:px-4 md:py-5"
        label={t("nonTech")}
        value={nonTech}
        hint={
          <RetroBadge
            typography="plain"
            tone="neutral"
            className="hero-interactive origin-center mt-1 max-w-full justify-center rounded-xl px-1 text-[8px] tracking-[0.02em] transition-[transform,background-color,border-color,color] hover:scale-[1.03] hover:border-foreground/40 hover:bg-muted hover:text-foreground active:scale-[1.08] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 sm:px-1.5 sm:text-[9px] md:px-2.5 md:text-[10px]"
          >
            Closed
          </RetroBadge>
        }
      />
    </div>
  )
}

export default BlogSummary
