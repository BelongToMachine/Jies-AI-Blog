import { getMdxArticle, getMdxArticleList } from "@/app/service/mdxArticles"
import { notFound } from "next/navigation"
import ArticleDetailLayout from "@/app/articles/_components/ArticleDetailLayout"
import type { Metadata } from "next"
import { locales } from "@/app/i18n/routing"
import { getLocalizedOpenGraph, getLocalizedPath } from "@/app/lib/seo"

interface Props {
  params: { locale: string; slug: string }
}

export async function generateStaticParams() {
  const articles = await getMdxArticleList()

  return articles.map((article) => ({
    locale: article.locale,
    slug: article.slug,
  }))
}

export default async function ArticleDetailPage({ params }: Props) {
  const article = await getMdxArticle(params.slug, params.locale).catch(() => null)

  if (!article || article.locale !== params.locale) {
    notFound()
  }

  return (
    <ArticleDetailLayout
      article={{
        slug: article.slug,
        title: article.title,
        publishedOn: article.publishedOn,
        locale: article.locale,
        htmlContent: article.htmlContent,
        headings: article.headings,
      }}
    />
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getMdxArticle(params.slug, params.locale).catch(() => null)

  if (!article || article.locale !== params.locale) {
    notFound()
  }

  const publishedArticles = await getMdxArticleList()
  const languages: Record<string, string> = {}

  for (const locale of locales) {
    if (
      publishedArticles.some(
        (publishedArticle) =>
          publishedArticle.locale === locale &&
          publishedArticle.slug === params.slug
      )
    ) {
      languages[locale] = getLocalizedPath(
        locale,
        `articles/${params.slug}`
      )
    }
  }

  if (languages.zh) {
    languages["x-default"] = languages.zh
  }

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: getLocalizedPath(
        params.locale,
        `articles/${params.slug}`
      ),
      languages,
    },
    openGraph: getLocalizedOpenGraph(
      params.locale,
      `articles/${params.slug}`,
      article.title,
      article.description,
      "article"
    ),
  }
}
