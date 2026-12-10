"use client"

interface Project {
  title: string
  description: string
  tech: string[]
  highlights: string[]
}

export default function ProjectGridBlock({
  title,
  data,
}: {
  title?: string
  data: { projects?: unknown[] }
}) {
  const projects = data.projects ?? []

  return (
    <div className="space-y-4">
      {title ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
          {title}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((item, index) => {
          const project = item as Project
          return (
            <div key={index} className="space-y-3 rounded-xl border border-border/40 p-4 transition-colors duration-200 hover:border-primary/50">
              <p className="mb-2 text-[13px] font-semibold tracking-[-0.01em] text-foreground">
                {project.title}
              </p>
              <p className="mb-3 text-[12px] leading-6 tracking-[0.04em] text-muted-foreground">
                {project.description}
              </p>

              <div className="mb-3 flex flex-wrap gap-1.5">
                {(project.tech ?? []).map((t: string, i: number) => (
                  <span
                    key={i}
                    className="hero-interactive inline-block origin-center rounded-xl border border-border/60 bg-background/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground transition-[transform,background-color,border-color,color] hover:scale-[1.03] hover:border-foreground/40 hover:bg-muted hover:text-foreground active:scale-[1.08] motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(project.highlights ?? []).map((h: string, i: number) => (
                  <span
                    key={i}
                    className="hero-interactive inline-block origin-center rounded-xl border border-primary/30 bg-primary/[0.06] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-primary transition-[transform,background-color,border-color,color] hover:scale-[1.03] hover:border-primary/70 hover:bg-primary/[0.09] hover:text-foreground active:scale-[1.08] motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
