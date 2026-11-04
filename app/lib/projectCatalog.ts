export const projectCatalog = [
  {
    key: "financial",
    slug: "trading-management-system",
    roleKey: "frontend",
    trackKey: "architecture",
    tech: ["React", "TypeScript", "TanStack Query", "Zustand", "Vite", "MUI"],
    highlightsCount: 3,
    accentColor: "primary",
  },
  {
    key: "uxAgent",
    slug: "ux-agent",
    roleKey: "fullstack",
    trackKey: "aiTooling",
    tech: ["GitHub Copilot", "TypeScript", "Node.js", "CLI", "React", "MUI"],
    highlightsCount: 3,
    accentColor: "amber",
  },
] as const

export type ProjectKey = (typeof projectCatalog)[number]["key"]
export type ProjectAccentColor = (typeof projectCatalog)[number]["accentColor"]
