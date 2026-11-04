import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Container } from "@radix-ui/themes"
import { getTranslations } from "next-intl/server"
import { Link } from "@/app/i18n/navigation"
import { RetroBadge } from "@/app/components/system/RetroBadge"
import { projectCatalog } from "@/app/lib/projectCatalog"
import {
  getLanguageAlternates,
  getLocalizedOpenGraph,
  getLocalizedPath,
} from "@/app/lib/seo"
import { locales } from "@/app/i18n/routing"

interface Props {
  params: { locale: string; slug: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projectCatalog.map((project) => ({ locale, slug: project.slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectCatalog.find((item) => item.slug === params.slug)

  if (!project) {
    notFound()
  }

  const t = await getTranslations({ locale: params.locale, namespace: "projects" })
  const title = t(`${project.key}.title`)
  const description = t(`${project.key}.description`)
  const pathname = `projects/${project.slug}`

  return {
    title,
    description,
    alternates: {
      canonical: getLocalizedPath(params.locale, pathname),
      languages: getLanguageAlternates(pathname),
    },
    openGraph: getLocalizedOpenGraph(
      params.locale,
      pathname,
      title,
      description
    ),
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = projectCatalog.find((item) => item.slug === params.slug)

  if (!project) {
    notFound()
  }

  const t = await getTranslations({ locale: params.locale, namespace: "projects" })
  const title = t(`${project.key}.title`)
  const description = t(`${project.key}.description`)
  const highlights = Array.from(
    { length: project.highlightsCount },
    (_, index) => t(`${project.key}.highlight${index + 1}`)
  )

  return (
    <Container className="content-page-shell">
      <article className="space-y-8 p-5 pt-10 md:pt-12">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground hover:underline"
        >
          <span aria-hidden="true">←</span>
          {t("backToProjects")}
        </Link>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <RetroBadge tone="neutral">{t("stateStreet.company")}</RetroBadge>
            <RetroBadge tone="amber">{t("stateStreet.period")}</RetroBadge>
            <RetroBadge tone="primary">{t(`roles.${project.roleKey}`)}</RetroBadge>
          </div>
          <h1 className="font-pixel text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] tracking-[0.03em] text-foreground">
            {title}
          </h1>
          <p className="section-copy max-w-3xl text-pretty">{description}</p>
          <RetroBadge tone="neutral">{t(`tracks.${project.trackKey}`)}</RetroBadge>
        </header>

        <section aria-labelledby="project-contributions-heading" className="space-y-4">
          <h2
            id="project-contributions-heading"
            className="font-pixel text-xl tracking-[0.04em] text-foreground md:text-2xl"
          >
            {t("contributionsLabel")}
          </h2>
          <ol className="grid gap-3">
            {highlights.map((highlight, index) => (
              <li
                key={highlight}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border border-border/60 bg-card/70 p-4 text-foreground"
              >
                <span className="font-medium text-primary">{index + 1}.</span>
                <span className="leading-7">{highlight}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="project-stack-heading" className="space-y-4">
          <h2
            id="project-stack-heading"
            className="font-pixel text-xl tracking-[0.04em] text-foreground md:text-2xl"
          >
            {t("stackLabel")}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((technology) => (
              <li key={technology}>
                <RetroBadge tone="neutral">{technology}</RetroBadge>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </Container>
  )
}
