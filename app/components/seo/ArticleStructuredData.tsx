import type { MdxArticle } from "@/app/service/mdxArticles"
import { SITE_URL } from "@/app/lib/seo"

export default function ArticleStructuredData({
  article,
  canonicalUrl,
}: {
  article: MdxArticle
  canonicalUrl: string
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    headline: article.title,
    description: article.description,
    inLanguage: article.locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(article.publishedOn ? { datePublished: article.publishedOn } : {}),
    ...(article.updatedOn ? { dateModified: article.updatedOn } : {}),
    ...(article.author
      ? { author: { "@type": "Person", name: article.author } }
      : {}),
    ...(article.tags?.length ? { keywords: article.tags } : {}),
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
