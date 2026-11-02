import type { MetadataRoute } from "next"
import { locales } from "@/app/i18n/routing"
import { getLocalizedPath, SITE_URL } from "@/app/lib/seo"
import { getMdxArticleList } from "@/app/service/mdxArticles"

const publicPagePaths = ["", "articles", "ai", "contact"]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = locales.flatMap((locale) =>
    publicPagePaths.map((pathname) => ({
      url: `${SITE_URL}${getLocalizedPath(locale, pathname)}`,
    }))
  )
  const publishedArticles = await getMdxArticleList()
  const articlePages = publishedArticles.map((article) => ({
    url: `${SITE_URL}${getLocalizedPath(
      article.locale,
      `articles/${article.slug}`
    )}`,
  }))

  return [...staticPages, ...articlePages]
}
