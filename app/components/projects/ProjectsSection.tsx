import { getTranslations } from "next-intl/server"
import Image from "next/image"
import { cn } from "@/lib/utils"
import HomeSectionLabel from "../about/HomeSectionLabel"

const accentLabelClassName =
  "text-[13px] font-semibold uppercase tracking-[0.08em] text-primary"

interface FeaturedProjectSection {
  label: string
  title: string
  highlights: string[]
}

export default async function ProjectsSection() {
  const t = await getTranslations("projects")

  return (
    <section id="projects">
      <HomeSectionLabel>{t("featuredLabel")}</HomeSectionLabel>

      <div className="relative [&:has([data-timeline-icon]:hover)>div:first-child>div]:bg-[#fcc31e]">
        <div aria-hidden="true" className="group/timeline-line absolute bottom-0 left-[28px] top-0 hidden w-5 -translate-x-1/2 cursor-pointer justify-center sm:left-[36px] md:left-[44px] md:flex">
          <div className="pointer-events-none h-full w-[2px] bg-border/90 transition-colors duration-200 group-hover/timeline-line:bg-[#fcc31e] md:w-[3px]" />
        </div>
        <div className="pointer-events-none relative z-10 space-y-5">
          <ProjectTimelineCard
            period={t("stateStreet.period")}
            title={t("stateStreet.company")}
            subtitle={t("stateStreet.roleTitle")}
            description={t("stateStreet.description")}
            tags={[
              t("stateStreet.tags.ux"),
              t("stateStreet.tags.mfe"),
              t("stateStreet.tags.knowledge"),
            ]}
            projects={[]}
            contributionsLabel={t("contributionsLabel")}
            logoSrc="/icons/state-street-symbol.png"
          />
          <ProjectTimelineCard
            period={t("sscTech.period")}
            title={t("sscTech.company")}
            subtitle={t("sscTech.roleTitle")}
            description={t("sscTech.description")}
            tags={[t("sscTech.tags.architecture"), t("sscTech.tags.integration")]}
            projects={[]}
            contributionsLabel={t("contributionsLabel")}
            logoSrc="/icons/ssc-tech.png"
          />
          <ProjectTimelineCard
            period={t("xiaoAn.period")}
            title={t("xiaoAn.company")}
            subtitle={t("xiaoAn.roleTitle")}
            description={t("xiaoAn.description")}
            tags={[t("xiaoAn.tags.visualEditor"), t("xiaoAn.tags.cms")]}
            projects={[]}
            contributionsLabel={t("contributionsLabel")}
            logoSrc="/icons/xiao-an-symbol.svg"
          />
        </div>
      </div>

    </section>
  )
}

function ProjectTimelineCard({
  period,
  title,
  subtitle,
  description,
  tags,
  projects,
  contributionsLabel,
  logoSrc,
}: {
  period: string
  title: string
  subtitle?: string
  description: string
  tags?: string[]
  projects: FeaturedProjectSection[]
  contributionsLabel: string
  logoSrc: string
}) {
  return (
    <div className="group/experience grid min-w-0 grid-cols-1 items-stretch gap-4 md:grid-cols-[88px_minmax(0,1fr)] md:gap-6">
      <div className="relative hidden justify-center md:flex">
        <div data-timeline-icon className="hero-interactive relative z-30 mt-5 flex h-11 w-11 shrink-0 origin-center items-center justify-center overflow-hidden rounded-[14px] border-[3px] border-border bg-background transition-[transform,border-color] group-hover/experience:border-[#fcc31e] hover:scale-[1.095] hover:border-[#fcc31e] active:scale-[1.12] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 md:mt-7 md:h-12 md:w-12">
          <Image
            src={logoSrc}
            alt=""
            width={40}
            height={40}
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="group pointer-events-auto relative min-w-0 transition-transform duration-200 hover:z-30 hover:scale-[1.01] md:hover:scale-[1.015] motion-reduce:hover:scale-100 motion-reduce:md:hover:scale-100">
        {/* Draw the left edge and tail as one continuous line. */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-0 z-20 hidden h-full w-[54px] overflow-visible [clip-path:inset(0_0_12px_0)] md:block"
        >
          <path
            className="stroke-border transition-colors duration-200 group-hover:stroke-[#fcc31e]"
            d="M52 1.5 Q41.5 1.5 41.5 12 V52 L1.5 60 L41.5 68 V5000"
            fill="none"
            strokeWidth={3}
            strokeLinejoin="miter"
            strokeLinecap="butt"
          />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 bottom-0 z-20 hidden h-3 w-[54px] overflow-visible md:block"
        >
          <path
            className="stroke-border transition-colors duration-200 group-hover:stroke-[#fcc31e]"
            d="M41.5 0 Q41.5 10.5 52 10.5"
            fill="none"
            strokeWidth={3}
            strokeLinecap="butt"
          />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-xl border-[3px] border-border transition-colors duration-200 group-hover:border-[#fcc31e] md:[clip-path:inset(0_0_0_12px)]"
        />

        <article className="relative z-10 min-w-0 cursor-pointer overflow-visible rounded-xl border-[3px] border-transparent bg-card/88 px-4 py-6 [overflow-wrap:anywhere] sm:px-5 md:px-8 md:py-8 lg:px-10 lg:py-10">
        <div>
          <div className="space-y-4">
            <div className="flex min-w-0 items-start gap-3">
              <div className="hero-interactive relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border-[3px] border-border bg-background transition-colors group-hover/experience:border-[#fcc31e] md:hidden">
                <Image
                  src={logoSrc}
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                  aria-hidden="true"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-2 md:flex-nowrap">
                <h3 className="origin-center min-w-0 cursor-pointer text-[clamp(1.2rem,2.2vw,2rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[color:color-mix(in_srgb,hsl(var(--foreground))_45%,hsl(var(--primary))_55%)] transition-[transform,color] group-hover:text-[#fcc31e] md:whitespace-nowrap md:hover:scale-[1.03] md:active:scale-[1.08] motion-reduce:md:hover:scale-100 motion-reduce:md:active:scale-100">
                  {title}
                </h3>
                <p className="min-w-0 cursor-pointer text-[clamp(0.85rem,1.25vw,1.1rem)] font-medium leading-normal tracking-[-0.02em] text-[hsl(0_0%_31%)] dark:text-[hsl(0_0%_62%)] md:shrink-0 md:leading-none">
                  ({period})
                </p>
              </div>
            </div>
            {subtitle ? (
              <p className="w-full max-w-none cursor-pointer text-sm font-medium leading-[1.5] text-[hsl(0_0%_31%)] dark:text-[hsl(0_0%_62%)] md:text-[15px]">
                {subtitle}
              </p>
            ) : null}
            <p className="w-full max-w-none cursor-pointer text-pretty text-[15px] leading-[1.7] text-foreground md:text-base md:leading-[1.75]">
              {description}
            </p>
            {tags?.length ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="hero-interactive inline-flex max-w-full origin-center items-center rounded-xl border-2 border-primary/30 bg-primary/[0.04] px-2.5 py-1.5 font-pixel text-[10px] font-medium uppercase leading-normal tracking-[0.18em] text-primary transition-[transform,background-color,border-color,color] hover:border-[#fcc31e] hover:bg-[#fcc31e]/10 hover:text-[#fcc31e] md:leading-none md:hover:scale-[1.03] md:active:scale-[1.08] motion-reduce:md:hover:scale-100 motion-reduce:md:active:scale-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {projects.length > 0 ? (
          <div className="mt-6 space-y-7">
            {projects.map((project, index) => (
              <section
                key={project.label}
                className={cn(index > 0 && "border-t border-border/60 pt-7")}
              >
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <h4 className="cursor-pointer text-[clamp(1.1rem,1.65vw,1.45rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground">
                    <span>{project.label}:</span>{" "}
                    <span className="text-foreground">{project.title}</span>
                  </h4>
                </div>

                <div className="mt-5">
                  <p className={cn(accentLabelClassName, "cursor-pointer")}>{contributionsLabel}</p>
                  <ol className="mt-3 space-y-3">
                    {project.highlights.map((highlight, highlightIndex) => (
                      <li
                        key={highlight}
                        className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3"
                      >
                        <span className="pt-0.5 text-[13px] font-semibold leading-none text-primary">
                          {highlightIndex + 1}.
                        </span>
                        <span className="cursor-pointer text-[14px] leading-relaxed text-foreground">
                          {highlight}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

              </section>
            ))}
          </div>
        ) : null}
      </article>
      </div>
    </div>
  )
}
