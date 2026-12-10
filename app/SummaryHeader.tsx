import { useTranslations } from "next-intl"
import HomeSectionLabel from "./components/about/HomeSectionLabel"

const SummaryHeader = () => {
  const t = useTranslations("home")

  return <HomeSectionLabel>{t("blogSummary")}</HomeSectionLabel>
}

export default SummaryHeader
