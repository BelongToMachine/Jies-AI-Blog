import { Container } from "@radix-ui/themes"
import { getTranslations } from "next-intl/server"
import { Link } from "@/app/i18n/navigation"
import { getMdxArticleList } from "@/app/service/mdxArticles"
import { RetroBadge } from "@/app/components/system/RetroBadge"
import {
  getLanguageAlternates,
  getLocalizedOpenGraph,
  getLocalizedPath,
} from "@/app/lib/seo"

interface Props {
  params: { locale: string }
}

const badgeHoverClass =
  "hero-interactive origin-center rounded-xl transition-[transform,background-color,border-color,color] hover:scale-[1.03] hover:text-foreground active:scale-[1.08] motion-reduce:hover:scale-100 motion-reduce:active:scale-100"

export default async function ArticlesPage({ params }: Props) {
  const t = await getTranslations({ locale: params.locale, namespace: "blogs" })
  const articles = await getMdxArticleList(params.locale)

  return (
    <Container className="content-page-shell">
      <div className="space-y-8 p-5 pt-10 md:pt-12 lg:pt-12">
        {/* Page Header */}
        <div className="space-y-6 mdx-index-shell">
          <h1 className="font-pixel text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] tracking-[0.03em] text-foreground">
            {params.locale === "zh" ? "文章" : "Articles"}
          </h1>
          <p className="section-copy mdx-index-copy max-w-2xl">
            {t("mdxListDescription")}
          </p>
        </div>

        {/* Articles */}
        <div className="grid gap-5">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="panel-grid group block rounded-xl border-[3px] border-border bg-background/85 p-6 shadow-[var(--shadow-elevated)] transition-[transform,border-color] duration-200 hover:scale-[1.01] hover:border-[#fcc31e] focus-visible:border-[#fcc31e] focus-visible:outline-none motion-reduce:hover:scale-100"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <RetroBadge
                    tone="primary"
                    className={`${badgeHoverClass} hover:border-primary/70 hover:bg-primary/[0.09]`}
                  >
                    {article.category
                      ? t(`category.${article.category}`)
                      : t("mdxBadge")}
                  </RetroBadge>
                  <RetroBadge
                    tone="neutral"
                    className={`${badgeHoverClass} hover:border-foreground/40 hover:bg-muted`}
                  >
                    {article.locale}
                  </RetroBadge>
                  <RetroBadge
                    tone="amber"
                    className={`${badgeHoverClass} hover:bg-[hsl(var(--signal-amber)/0.2)]`}
                  >
                    {article.publishedOn}
                  </RetroBadge>
                </div>
                <h2 className="mdx-index-card-title font-pixel text-xl tracking-[0.04em] text-foreground transition-colors group-hover:text-primary md:text-2xl">
                  {article.title}
                </h2>
                <p className="mdx-index-card-copy max-w-3xl text-sm leading-7 text-foreground">
                  {article.description}
                </p>
                <div className="flex items-center gap-2 pt-1 text-xs text-primary">
                  <span className="font-pixel uppercase tracking-[0.2em]">
                    {params.locale === "zh" ? "阅读" : "Read"}
                  </span>
                  <span className="pixel-arrow transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Container>
  )
}

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations({ locale: params.locale, namespace: "meta" })

  return {
    title: t("mdxArticlesTitle"),
    description: t("mdxArticlesDescription"),
    alternates: {
      canonical: getLocalizedPath(params.locale, "articles"),
      languages: getLanguageAlternates("articles"),
    },
    openGraph: getLocalizedOpenGraph(
      params.locale,
      "articles",
      t("mdxArticlesTitle"),
      t("mdxArticlesDescription"),
    ),
  }
}
