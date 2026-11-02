import type { Metadata } from "next"

export const SITE_URL = "https://jie-craft.com"

export function getLocalizedPath(locale: string, pathname = "") {
  const normalizedPathname = pathname.replace(/^\/+|\/+$/g, "")

  return normalizedPathname
    ? `/${locale}/${normalizedPathname}`
    : `/${locale}`
}

export function getLanguageAlternates(pathname = "") {
  const normalizedPathname = pathname.replace(/^\/+|\/+$/g, "")
  const localizedPath = normalizedPathname ? `/${normalizedPathname}` : ""

  return {
    en: `/en${localizedPath}`,
    zh: `/zh${localizedPath}`,
    "x-default": `/zh${localizedPath}`,
  }
}

export function getLocalizedOpenGraph(
  locale: string,
  pathname: string,
  title: string,
  description: string,
  type: "website" | "article" = "website"
): Metadata["openGraph"] {
  const metadata = {
    title,
    description,
    url: `${SITE_URL}${getLocalizedPath(locale, pathname)}`,
    siteName: "Jie",
    locale: locale === "zh" ? "zh_CN" : "en_US",
  }

  return type === "article"
    ? { ...metadata, type: "article" }
    : { ...metadata, type: "website" }
}
