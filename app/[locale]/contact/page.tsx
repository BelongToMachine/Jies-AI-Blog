import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import ContactForm from "./ContactForm"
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
    title: t("contactTitle"),
    description: t("contactDescription"),
    alternates: {
      canonical: getLocalizedPath(params.locale, "contact"),
      languages: getLanguageAlternates("contact"),
    },
    openGraph: getLocalizedOpenGraph(
      params.locale,
      "contact",
      t("contactTitle"),
      t("contactDescription")
    ),
  }
}

export default function ContactPage() {
  return <ContactForm />
}
