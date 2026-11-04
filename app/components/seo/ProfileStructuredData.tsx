import { getTranslations } from "next-intl/server"
import { getLocalizedPath, SITE_URL } from "@/app/lib/seo"

const profileImage =
  "/images/selfie-no-background-outlined-wide-padded-focus-orange-1080.webp"

export default async function ProfileStructuredData({
  locale,
}: {
  locale: string
}) {
  const [meta, footer] = await Promise.all([
    getTranslations({ locale, namespace: "meta" }),
    getTranslations({ locale, namespace: "footer" }),
  ])
  const profileUrl = `${SITE_URL}${getLocalizedPath(locale)}`
  const websiteId = `${SITE_URL}/#website`

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: "Jie",
        inLanguage: ["en", "zh"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${profileUrl}#profile`,
        url: profileUrl,
        name: `${meta("homeTitle")} | Jie`,
        description: meta("homeDescription"),
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Jie",
          jobTitle: footer("identity"),
          description: meta("homeDescription"),
          url: profileUrl,
          image: `${SITE_URL}${profileImage}`,
          sameAs: [
            "https://github.com/BelongToMachine",
            "https://www.linkedin.com/in/yongjie-liao-070162296/",
          ],
          knowsAbout: [
            "Frontend development",
            "UX engineering",
            "AI agents",
            "React",
            "Next.js",
            "TypeScript",
            "PostgreSQL",
            "Prisma",
            "Redis",
            "LLM APIs",
            "Cloud and DevOps",
          ],
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  )
}
