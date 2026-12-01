import { Github, Globe, Layers, LayoutGrid } from "lucide-react";
import type { Project } from "@/types";

interface StatsBarProps {
  projects: Project[];
}

export function StatsBar({ projects }: StatsBarProps) {
  const stats = [
    { label: "Módulos", value: projects.length, icon: LayoutGrid },
    { label: "Sitios web", value: projects.filter((p) => p.live_url).length, icon: Globe },
    { label: "Repositorios", value: projects.filter((p) => p.repo_url).length, icon: Github },
    { label: "Web + Código", value: projects.filter((p) => p.access_type === "both").length, icon: Layers },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-lg border bg-card p-4">
          <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <stat.icon className="size-3.5 text-blue-600 dark:text-blue-400" />
            {stat.label}
          </div>
          <p className="mt-1 font-heading text-3xl font-bold tabular-nums tracking-tight">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
