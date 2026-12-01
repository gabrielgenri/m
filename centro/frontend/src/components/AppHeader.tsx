import { Moon, Plus, Sun } from "lucide-react";
import { Github } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface AppHeaderProps {
  onNewProject: () => void;
  onImportFromGithub: () => void;
}

export function AppHeader({ onNewProject, onImportFromGithub }: AppHeaderProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header
      data-testid="app-header"
      className="sticky top-0 z-40 border-b border-border bg-background/85 shadow-sm backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:gap-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary/10 font-heading text-sm font-bold text-primary">
            GG
          </span>
          <div className="min-w-0 leading-tight">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Gabriel Genri
            </p>
            <p className="truncate font-heading text-base font-bold tracking-tight sm:text-lg">
              Centro de Comando
            </p>
          </div>
        </div>

        <span
          className="ml-2 hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-300 md:inline-flex"
          title="El lanzador está en línea"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-2 animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          En línea
        </span>

        <div className="ml-auto flex items-center gap-2">
          <Button
            data-testid="theme-toggle-button"
            variant="outline"
            size="icon"
            aria-label="Cambiar tema"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {mounted && resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button
            data-testid="github-import-button"
            variant="outline"
            onClick={onImportFromGithub}
            aria-label="Importar proyecto desde GitHub"
          >
            <Github className="size-4" />
            <span className="hidden sm:inline">Importar repo</span>
          </Button>
          <Button data-testid="add-project-button" onClick={onNewProject} className="whitespace-nowrap">
            <Plus className="size-4" />
            Nuevo proyecto
          </Button>
        </div>
      </div>
    </header>
  );
}
