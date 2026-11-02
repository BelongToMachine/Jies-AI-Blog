import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import AIPlayground from "./AIPlayground"
import {
  getLanguageAlternates,
  getLocalizedOpenGraph,
  getLocalizedPath,
} from "@/app/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" })

  return {
    title: t("aiTitle"),
    description: t("aiDescription"),
    alternates: {
      canonical: getLocalizedPath(params.locale, "ai"),
      languages: getLanguageAlternates("ai"),
    },
    openGraph: getLocalizedOpenGraph(
      params.locale,
      "ai",
      t("aiTitle"),
      t("aiDescription")
    ),
  }
}

export default function AIPage() {
  return <AIPlayground />
}
