"use client"

import type { ReactNode } from "react"
import NextLink from "next/link"
import { useTranslations } from "next-intl"
import { Link, usePathname } from "@/app/i18n/navigation"
import { cn } from "@/lib/utils"
import PixelGithubIcon from "./navbar/PixelGithubIcon"
import MotionPreferenceControl from "./MotionPreferenceControl"

const PixelLinkedInIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    shapeRendering="crispEdges"
    className={cn("h-6 w-6", className)}
    fill="currentColor"
  >
    <path d="M22 0H2v24h20V0zM8 20H5V9h3v11zM6.5 7.3c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8zM20 20h-3v-5.6c0-3.4-4-3.1-4 0V20h-3V9h3v1.8c1.4-2.6 7-2.8 7 2.5V20z" />
  </svg>
)

const PixelMailIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    shapeRendering="crispEdges"
    className={cn("h-5 w-5", className)}
    fill="currentColor"
  >
    <path d="M23 4H1v16h22V4zm-2 2v.4l-9 5.6-9-5.6V6h18zm0 12H3V9.2l9 5.6 9-5.6V18z" />
  </svg>
)

interface FooterLink {
  label: string
  href: string
}

interface FooterContactLink extends FooterLink {
  detail: string
  icon: ReactNode
}

const footerLinkClassName =
  "group relative flex items-center rounded-xl border-2 border-transparent px-3 py-2.5 transition-colors duration-200 after:pointer-events-none after:absolute after:-bottom-0.5 after:-left-0.5 after:-right-0.5 after:h-px after:bg-border/60 after:content-[''] hover:border-[#fcc31e] hover:after:opacity-0 focus-visible:border-[#fcc31e] focus-visible:outline-none focus-visible:after:opacity-0"

export default function Footer() {
  const t = useTranslations("footer")
  const navT = useTranslations("nav")
  const pathname = usePathname()

  if (pathname === "/ai") {
    return null
  }

  const navLinks: FooterLink[] = [
    { label: navT("blogs"), href: "/articles" },
    { label: navT("ai"), href: "/ai" },
  ]

  const socialLinks: FooterContactLink[] = [
    {
      label: "GitHub",
      href: "https://github.com/BelongToMachine",
      detail: "github.com/BelongToMachine",
      icon: <PixelGithubIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/yongjie-liao-070162296/",
      detail: "linkedin.com/in/yongjie-liao-070162296",
      icon: <PixelLinkedInIcon className="h-5 w-5 sm:h-6 sm:w-6" />,
    },
  ]

  return (
    <footer className="relative z-40 border-t-4 border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(11rem,0.8fr)_minmax(0,1fr)] lg:gap-x-12">
          <div className="space-y-4 border-b-2 border-border/70 pb-8 md:col-span-2 lg:col-span-1 lg:border-b-0 lg:border-r-2 lg:pb-0 lg:pr-10">
            <p className="font-pixel text-lg uppercase tracking-[0.14em] text-foreground sm:text-xl lg:text-2xl">
              {t("identity")}
            </p>
            <p className="font-pixel max-w-[36rem] text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {t("tagline")}
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-pixel text-[11px] uppercase tracking-[0.28em] text-primary sm:text-xs">
              {t("navigate")}
            </p>
            <ul className="grid gap-1.5">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={
                      pathname === link.href || pathname.startsWith(`${link.href}/`)
                        ? "page"
                        : undefined
                    }
                    className={cn(
                      footerLinkClassName,
                      "justify-between",
                      (pathname === link.href || pathname.startsWith(`${link.href}/`)) &&
                        "border-[#fcc31e] bg-[#fcc31e]/10 after:opacity-0",
                    )}
                  >
                    <span className="font-pixel text-sm uppercase tracking-[0.14em] text-foreground transition-colors duration-200 group-hover:text-primary sm:text-[15px]">
                      {link.label}
                    </span>
                    <span className="font-pixel text-xs tracking-[0.16em] text-muted-foreground transition-colors duration-200 group-hover:text-primary sm:text-sm">
                      0{index + 1}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-pixel text-[11px] uppercase tracking-[0.28em] text-primary sm:text-xs">
              {t("connect")}
            </p>
            <div className="grid gap-3">
              {socialLinks.map((link) => (
                <NextLink
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label}: ${link.detail} (${t("externalLinkHint")})`}
                  className={cn(footerLinkClassName, "gap-3")}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-border/80 bg-background/60 text-muted-foreground transition-colors duration-200 group-hover:border-[#fcc31e] group-hover:bg-[#fcc31e]/10 group-hover:text-[#fcc31e] group-focus-visible:border-[#fcc31e] group-focus-visible:bg-[#fcc31e]/10 group-focus-visible:text-[#fcc31e]">
                    {link.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-pixel text-sm uppercase tracking-[0.14em] text-foreground transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:text-[15px]">
                      {link.label}
                    </span>
                    <span className="font-pixel mt-1 block break-all text-sm text-muted-foreground transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:break-normal sm:text-base">
                      {link.detail}
                    </span>
                  </span>
                </NextLink>
              ))}
              <NextLink
                href="mailto:jie.craft@outlook.com"
                className={cn(footerLinkClassName, "gap-3")}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-border/80 bg-background/60 text-primary transition-colors duration-200 group-hover:border-[#fcc31e] group-hover:bg-[#fcc31e]/10 group-hover:text-[#fcc31e] group-focus-visible:border-[#fcc31e] group-focus-visible:bg-[#fcc31e]/10 group-focus-visible:text-[#fcc31e]">
                  <PixelMailIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-pixel text-sm uppercase tracking-[0.14em] text-foreground transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:text-[15px]">
                    Email
                  </span>
                <span className="font-pixel mt-1 block break-all text-sm text-muted-foreground transition-colors duration-200 group-hover:text-primary group-focus-visible:text-primary sm:break-normal sm:text-base">
                  jie.craft@outlook.com
                </span>
                </span>
              </NextLink>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t-2 border-border/80 pt-4 sm:mt-10 sm:pt-5 lg:mt-12">
          <div className="flex flex-col items-center gap-4 min-[560px]:flex-row min-[560px]:justify-between min-[560px]:gap-6">
            <MotionPreferenceControl compact className="w-full min-[560px]:w-auto" />
            <p className="shrink-0 whitespace-nowrap font-pixel text-center text-[11px] tracking-[0.06em] text-muted-foreground sm:text-[15px] sm:tracking-[0.08em]">
              {t("copyright")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
