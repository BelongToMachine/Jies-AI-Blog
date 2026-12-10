import type { ReactNode } from "react"

export default function HomeSectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="group/section-heading mb-4 flex cursor-pointer items-center gap-3 md:mb-5">
      <h2 className="font-pixel inline-block origin-left text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground transition-[transform,color] duration-200 group-hover/section-heading:scale-[1.03] group-hover/section-heading:text-[#fcc31e] motion-reduce:group-hover/section-heading:scale-100">
        {children}
      </h2>
      <div className="h-px flex-1 bg-border/40 transition-colors duration-200 group-hover/section-heading:bg-[#fcc31e]" />
    </div>
  )
}
