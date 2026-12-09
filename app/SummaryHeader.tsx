import React from "react"
import { useTranslations } from "next-intl"
import SectionHeading from "./components/system/SectionHeading"

const SummaryHeader = () => {
  const t = useTranslations("home")

  return (
    <div>
      <SectionHeading
        title={t("blogSummary")}
        align="left"
        titleClassName="inline-block origin-center cursor-pointer font-rounded-display font-semibold tracking-[-0.02em] transition-transform duration-200 hover:scale-[1.03] motion-reduce:hover:scale-100"
        variant="plain"
      />
    </div>
  )
}

export default SummaryHeader
