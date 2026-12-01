import { useMemo, useState } from "react";
import { Github, RefreshCw } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { FilterBar, type AccessFilter } from "@/components/FilterBar";
import { GithubImportDialog } from "@/components/GithubImportDialog";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectDialog } from "@/components/ProjectDialog";
import { StatsBar } from "@/components/StatsBar";
import { Button, buttonVariants } from "@/components/ui/button";
import { useLinkHealth, useProjects, useReorderProjects } from "@/hooks/useProjects";
import { cn } from "@/lib/utils";
import { GITHUB_PROFILE_URL, normalizeText, type Project, type ProjectInput } from "@/types";

const GRID_KEY = "grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3";

export default function Home() {
  const { data, isPending, isError, refetch } = useProjects();
  const health = useLinkHealth();
  const reorderProjects = useReorderProjects();
  const projects = data ?? [];

  const [search, setSearch] = useState("");
  const [access, setAccess] = useState<AccessFilter>("all");
  const [category, setCategory] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [prefill, setPrefill] = useState<Partial<ProjectInput> | null>(null);
  const [deleting, setDeleting] = useState<Project | null>(null);
  const [importOpen, setImportOpen] = useState(false);

  const healthById = useMemo(
    () => new Map((health.data ?? []).map((item) => [item.project_id, item])),
    [health.data],
  );

  const categories = useMemo(
    () => [...new Set(projects.map((p) => p.category))].sort((a, b) => a.localeCompare(b, "es")),
    [projects],
  );

  const filtered = useMemo(() => {
    const query = normalizeText(search.trim());
    return projects.filter((p) => {
      if (access !== "all" && p.access_type !== access) return false;
      if (category !== "all" && p.category !== category) return false;
      if (query && !normalizeText(`${p.title} ${p.description} ${p.category}`).includes(query)) return false;
      return true;
    });
  }, [projects, search, access, category]);

  const hasFilters = search.trim() !== "" || access !== "all" || category !== "all";

  function openCreate() {
    setPrefill(null);
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(project: Project) {
    setEditing(project);
    setDialogOpen(true);
  }

  function handleGithubImport(values: Partial<ProjectInput>) {
    setPrefill(values);
    setEditing(null);
    setImportOpen(false);
    setDialogOpen(true);
  }

  // Reordering acts on the full list, so it also works while a filter is active.
  function moveProject(project: Project, direction: -1 | 1) {
    const index = projects.findIndex((p) => p.id === project.id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= projects.length) return;
    const ids = projects.map((p) => p.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    reorderProjects.mutate(ids);
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader onNewProject={openCreate} onImportFromGithub={() => setImportOpen(true)} />

      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* Hero + stats — editorial masthead */}
        <section className="border-b py-10 sm:py-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            // Gabriel Genri · Ecosistema de proyectos
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">Centro de Comando</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            Lanzador y panel de control de los sitios web y repositorios de Gabriel Genri. Explorá, buscá y abrí cada
            proyecto: este panel centraliza el acceso, nunca reemplaza los sitios originales.
          </p>
          <div className="mt-8">
            <StatsBar projects={projects} />
          </div>
        </section>

        {/* Search + filters ribbon */}
        <section className="py-6">
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            access={access}
            onAccessChange={setAccess}
            category={category}
            onCategoryChange={setCategory}
            categories={categories}
          />
        </section>

        {/* List heading + link-health refresh */}
        <div className="flex items-center justify-between pb-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Listado · {filtered.length} {filtered.length === 1 ? "proyecto" : "proyectos"}
          </p>
          <Button
            data-testid="refresh-health-button"
            variant="ghost"
            size="icon-xs"
            aria-label="Verificar el estado de los enlaces"
            title="Verificar el estado de los enlaces"
            onClick={() => health.refetch()}
            disabled={health.isFetching}
          >
            <RefreshCw className={cn("size-3.5", health.isFetching && "animate-spin")} />
          </Button>
        </div>

        {/* Launcher grid — the data-dependent region: shell always renders */}
        <section aria-live="polite">
          {isPending ? (
            <div className={GRID_KEY}>
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="h-56 animate-pulse rounded-xl border bg-muted" />
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-xl border border-dashed p-10 text-center">
              <p className="font-mono text-sm text-muted-foreground">$ curl /api/projects → error de conexión</p>
              <p className="mt-3 font-heading text-lg font-semibold">No se pudo cargar la lista de proyectos</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Revisá tu conexión e intentá de nuevo — el resto del panel sigue disponible.
              </p>
              <Button data-testid="retry-load-button" variant="outline" size="sm" className="mt-4" onClick={() => refetch()}>
                Reintentar
              </Button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed p-10 text-center">
              <p className="font-mono text-sm text-muted-foreground">
                $ buscar --acceso={access} --categoria={category !== "all" ? category : "todas"} &quot;{search}&quot;
              </p>
              <p className="mt-3 font-heading text-lg font-semibold">Sin resultados</p>
              <p className="mt-1 text-sm text-muted-foreground">Ningún proyecto coincide con los filtros actuales.</p>
              {hasFilters && (
                <Button
                  data-testid="reset-filters-button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setSearch("");
                    setAccess("all");
                    setCategory("all");
                  }}
                >
                  Restablecer filtros
                </Button>
              )}
            </div>
          ) : (
            <div key={`${access}|${category}`} className={GRID_KEY}>
              {filtered.map((project, index) => {
                const fullIndex = projects.findIndex((p) => p.id === project.id);
                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    health={healthById.get(project.id)}
                    canMoveUp={fullIndex > 0}
                    canMoveDown={fullIndex < projects.length - 1}
                    reorderDisabled={reorderProjects.isPending}
                    onMove={(direction) => moveProject(project, direction)}
                    onEdit={openEdit}
                    onDelete={setDeleting}
                  />
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-heading text-sm font-bold">Centro de Comando — Gabriel Genri</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Lanzador centralizado: los enlaces abren los sitios y repositorios originales en una pestaña nueva.
            </p>
          </div>
          <a
            data-testid="footer-github-link"
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            <Github className="size-4" />
            Ver todos los repositorios en GitHub
          </a>
        </div>
      </footer>

      <ProjectDialog open={dialogOpen} onOpenChange={setDialogOpen} project={editing} prefill={prefill} />
      <DeleteConfirmDialog
        project={deleting}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
      />
      <GithubImportDialog open={importOpen} onOpenChange={setImportOpen} onImport={handleGithubImport} />
    </div>
  );
}
