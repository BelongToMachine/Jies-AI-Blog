import type { Metadata } from "next"
import AboutSections from "../components/about/AboutSections"
import ProfileStructuredData from "@/app/components/seo/ProfileStructuredData"
import { getTranslations } from "next-intl/server"
import {
  getLanguageAlternates,
  getLocalizedOpenGraph,
  getLocalizedPath,
} from "@/app/lib/seo"

interface Props {
  params: { locale: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" })

  return {
    title: t("homeTitle"),
    description: t("homeDescription"),
    alternates: {
      canonical: getLocalizedPath(params.locale),
      languages: getLanguageAlternates(),
    },
    openGraph: getLocalizedOpenGraph(
      params.locale,
      "",
      t("homeTitle"),
      t("homeDescription")
    ),
  }
}

export default function IndexPage({ params }: Props) {
  return (
    <>
      <ProfileStructuredData locale={params.locale} />
      <AboutSections
        locale={params.locale}
        sectionId="home-about-section"
        showBackLink={false}
        pinHeroUnderDesktop
        roundedButtons
      />
    </>
  )
}
