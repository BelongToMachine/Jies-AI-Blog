"use client"

import { useTranslations } from "next-intl"
import type { ChangeEvent } from "react"
import { ChevronDown } from "lucide-react"
import { useAdaptiveMotion } from "@/app/hooks/useAdaptiveMotion"
import type { MotionPreference } from "@/app/context/AdaptiveMotionContext"
import { cn } from "@/lib/utils"

interface MotionPreferenceControlProps {
  className?: string
  compact?: boolean
}

export default function MotionPreferenceControl({
  className,
  compact = false,
}: MotionPreferenceControlProps) {
  const t = useTranslations("footer")
  const { motionPreference, setMotionPreference } = useAdaptiveMotion()

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setMotionPreference(event.target.value as MotionPreference)
  }

  return (
    <div className={cn("flex min-w-0 items-center justify-center gap-2", className)}>
      <label
        htmlFor="motion-preference"
        className="shrink-0 font-pixel text-xs tracking-[0.08em] text-muted-foreground"
      >
        {t("motionPreferenceLabel")}
      </label>
      <div className="relative min-w-0">
        <select
          id="motion-preference"
          value={motionPreference}
          onChange={handleChange}
          aria-label={t("motionPreferenceLabel")}
          className={cn(
            "retro-select block min-h-11 min-w-0 max-w-full cursor-pointer appearance-none rounded-xl bg-background/80 pr-10 text-xs transition-colors duration-200 hover:border-[#fcc31e] focus:border-[#fcc31e]",
            compact ? "w-[9rem] sm:w-[11rem]" : "w-auto",
          )}
        >
          <option value="system">{t("motionPreferenceSystem")}</option>
          <option value="full">{t("motionPreferenceFull")}</option>
          <option value="reduced">{t("motionPreferenceReduced")}</option>
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground"
        />
      </div>
    </div>
  )
}
