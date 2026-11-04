import "./globals.css"
import type { Metadata } from "next"
import { headers } from "next/headers"
import Script from "next/script"
import "@radix-ui/themes/styles.css"
import "@pigment-css/react/styles.css"
import { getLocale } from "next-intl/server"
import { GlobalChatRuntimeProvider } from "./context/GlobalChatRuntimeContext"
import { Analytics } from "@vercel/analytics/next"
import DeferredFontLoader from "./DeferredFontLoader"
import { bebasNeue } from "@/lib/fonts"
import { SITE_URL } from "@/app/lib/seo"

const analyticsEnabled =
  process.env.NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS === "true"

const siteName = "Jie"
const defaultTitle = `${siteName} | Full-Stack AI Product Engineer`
const defaultDescription =
  "Jie builds production-ready web apps and AI product features with React, Next.js, PostgreSQL, Prisma, Redis, and LLM APIs."
const iconVersion = "20260623b"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: siteName,
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: [
    "full-stack AI product engineer",
    "front-end development",
    "UX",
    "AI agents",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "LLM APIs",
  ],
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: "website",
  },
  icons: {
    shortcut: [
      {
        url: `/icons/jie-tab-icon.png?v=${iconVersion}`,
        type: "image/png",
        sizes: "64x64",
      },
    ],
    icon: [
      {
        url: `/icons/jie-tab-icon.png?v=${iconVersion}`,
        type: "image/png",
        sizes: "64x64",
      },
    ],
    apple: [
      {
        url: `/icons/jie-apple-icon.png?v=${iconVersion}`,
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const visitorCountry = headers().get("x-vercel-ip-country")
  const shouldLoadAnalytics =
    analyticsEnabled && visitorCountry !== "CN"

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={bebasNeue.variable}
    >
      <head>
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html:
              "(function(){" +
              "var m=localStorage.getItem('color-mode');" +
              "if(m!=='light'&&m!=='dark'){m=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';}" +
              "document.documentElement.classList.toggle('dark',m==='dark');" +
              "document.documentElement.dataset.colorMode=m;" +
              "document.documentElement.style.colorScheme=m;" +
              "})();",
          }}
        />
        <Script id="theme-script" src="/index.js" strategy="beforeInteractive" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          {locale === "zh" ? "跳到主要内容" : "Skip to main content"}
        </a>
        <GlobalChatRuntimeProvider>{children}</GlobalChatRuntimeProvider>
        <DeferredFontLoader />
        {shouldLoadAnalytics ? <Analytics /> : null}
      </body>
    </html>
  )
}
