import { ArrowDown, ArrowUp, ExternalLink, Github, Globe, Pencil, Star, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants, Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { STATUS_LABELS, type LinkHealth, type Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  health?: LinkHealth;
  canMoveUp: boolean;
  canMoveDown: boolean;
  reorderDisabled: boolean;
  onMove: (direction: -1 | 1) => void;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
}

export function ProjectCard({
  project,
  index,
  health,
  canMoveUp,
  canMoveDown,
  reorderDisabled,
  onMove,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4), ease: "easeOut" }}
      className="h-full"
    >
      <Card
        data-testid={`project-card-${project.id}`}
        className="flex h-full flex-col transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
      >
        <CardHeader>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            {project.category} · {STATUS_LABELS[project.status]}
          </p>
          <CardTitle className="flex items-center gap-2 text-xl">
            {project.featured && (
              <Star className="size-4 shrink-0 fill-amber-400 text-amber-400" aria-label="Proyecto destacado" />
            )}
            {project.title}
          </CardTitle>
          <CardAction className="flex items-center gap-0.5">
            <Button
              data-testid={`project-move-up-${project.id}`}
              variant="ghost"
              size="icon-xs"
              aria-label={`Subir ${project.title} en la lista`}
              disabled={!canMoveUp || reorderDisabled}
              onClick={() => onMove(-1)}
            >
              <ArrowUp className="size-3.5" />
            </Button>
            <Button
              data-testid={`project-move-down-${project.id}`}
              variant="ghost"
              size="icon-xs"
              aria-label={`Bajar ${project.title} en la lista`}
              disabled={!canMoveDown || reorderDisabled}
              onClick={() => onMove(1)}
            >
              <ArrowDown className="size-3.5" />
            </Button>
            <Button
              data-testid={`project-edit-button-${project.id}`}
              variant="ghost"
              size="icon-xs"
              aria-label={`Editar ${project.title}`}
              onClick={() => onEdit(project)}
            >
              <Pencil className="size-3.5" />
            </Button>
            <Button
              data-testid={`project-delete-button-${project.id}`}
              variant="ghost"
              size="icon-xs"
              aria-label={`Eliminar ${project.title}`}
              onClick={() => onDelete(project)}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-3.5" />
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="flex-1 space-y-4">
          <CardDescription className="leading-relaxed">{project.description}</CardDescription>
          <div className="flex flex-wrap gap-2">
            {project.live_url && (
              <Badge
                className="gap-1.5 border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                title={
                  health
                    ? health.status === "ok"
                      ? `Enlace verificado: HTTP ${health.http_status}`
                      : `Enlace caído${health.http_status ? `: HTTP ${health.http_status}` : ": sin respuesta"}`
                    : "Estado del enlace sin verificar"
                }
              >
                <span
                  data-testid={`health-dot-${project.id}`}
                  className={cn(
                    "size-1.5 rounded-full",
                    health?.status === "ok" && "bg-emerald-500 dark:bg-emerald-400",
                    health?.status === "error" && "bg-red-500 dark:bg-red-400",
                    !health && "bg-muted-foreground/50",
                  )}
                />
                <Globe className="size-3" />
                Web en vivo
              </Badge>
            )}
            {project.repo_url && (
              <Badge className="gap-1.5 border border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                <Github className="size-3" />
                Código fuente
              </Badge>
            )}
          </div>
        </CardContent>

        <CardFooter className="gap-2">
          {project.live_url && (
            <a
              data-testid={`project-live-link-${project.id}`}
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "sm" })}
            >
              <ExternalLink className="size-4" />
              Abrir sitio
            </a>
          )}
          {project.repo_url && (
            <a
              data-testid={`project-repo-link-${project.id}`}
              href={project.repo_url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: project.live_url ? "outline" : "default", size: "sm" })}
            >
              <Github className="size-4" />
              Ver código
            </a>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
