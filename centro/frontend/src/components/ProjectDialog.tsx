import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCreateProject, useUpdateProject } from "@/hooks/useProjects";
import { STATUS_LABELS, type Project, type ProjectInput, type ProjectStatus } from "@/types";

interface ProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** null → create mode; a project → edit mode */
  project: Project | null;
  /** Values prefilled by the GitHub import flow (create mode only). */
  prefill?: Partial<ProjectInput> | null;
}

interface FormState {
  title: string;
  description: string;
  category: string;
  live_url: string;
  repo_url: string;
  status: ProjectStatus;
  featured: boolean;
}

const EMPTY_FORM: FormState = {
  title: "",
  description: "",
  category: "Proyecto",
  live_url: "",
  repo_url: "",
  status: "active",
  featured: false,
};

export function ProjectDialog({ open, onOpenChange, project, prefill }: ProjectDialogProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const create = useCreateProject();
  const update = useUpdateProject();
  const isPending = create.isPending || update.isPending;

  // Re-seed the form each time the dialog opens: edit → the project, create → optional prefill.
  useEffect(() => {
    if (!open) return;
    if (project) {
      setForm({
        title: project.title,
        description: project.description,
        category: project.category,
        live_url: project.live_url ?? "",
        repo_url: project.repo_url ?? "",
        status: project.status,
        featured: project.featured,
      });
    } else {
      setForm({
        ...EMPTY_FORM,
        ...prefill,
        live_url: prefill?.live_url ?? "", // ProjectInput allows null; the form uses ""
        repo_url: prefill?.repo_url ?? "",
      });
    }
  }, [open, project, prefill]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      toast.error("El título y la descripción son obligatorios");
      return;
    }
    if (!form.live_url.trim() && !form.repo_url.trim()) {
      toast.error("Ingresá al menos un enlace: sitio web o repositorio");
      return;
    }
    const input: ProjectInput = {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category.trim() || "Proyecto",
      live_url: form.live_url.trim() || null,
      repo_url: form.repo_url.trim() || null,
      status: form.status,
      featured: form.featured,
    };
    if (project) {
      update.mutate({ id: project.id, input }, { onSuccess: () => onOpenChange(false) });
    } else {
      create.mutate(input, { onSuccess: () => onOpenChange(false) });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{project ? "Editar proyecto" : "Nuevo proyecto"}</DialogTitle>
          <DialogDescription>
            Ingresá al menos un enlace — sitio web o repositorio. Los enlaces abren en una pestaña nueva.
          </DialogDescription>
        </DialogHeader>

        <form data-testid="project-modal-form" onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="project-title">Título</Label>
            <Input
              id="project-title"
              data-testid="project-form-title"
              value={form.title}
              onChange={(event) => setForm((f) => ({ ...f, title: event.target.value }))}
              placeholder="Ej.: Monitor"
              maxLength={120}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="project-description">Descripción breve</Label>
            <Textarea
              id="project-description"
              data-testid="project-form-description"
              value={form.description}
              onChange={(event) => setForm((f) => ({ ...f, description: event.target.value }))}
              placeholder="Una línea que explique qué es el proyecto…"
              rows={3}
              maxLength={600}
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="project-category">Categoría</Label>
              <Input
                id="project-category"
                data-testid="project-form-category"
                value={form.category}
                onChange={(event) => setForm((f) => ({ ...f, category: event.target.value }))}
                placeholder="Ej.: Editorial"
                maxLength={60}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="project-status">Estado</Label>
              <Select
                value={form.status}
                onValueChange={(value) => setForm((f) => ({ ...f, status: value as ProjectStatus }))}
              >
                <SelectTrigger id="project-status" data-testid="project-form-status">
                  <SelectValue>{(value) => STATUS_LABELS[value as ProjectStatus]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Activo</SelectItem>
                  <SelectItem value="stable">Estable</SelectItem>
                  <SelectItem value="archive">Archivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="project-live-url">Sitio web (opcional)</Label>
            <Input
              id="project-live-url"
              data-testid="project-form-live-url"
              type="url"
              value={form.live_url}
              onChange={(event) => setForm((f) => ({ ...f, live_url: event.target.value }))}
              placeholder="https://…"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="project-repo-url">Repositorio (opcional)</Label>
            <Input
              id="project-repo-url"
              data-testid="project-form-repo-url"
              type="url"
              value={form.repo_url}
              onChange={(event) => setForm((f) => ({ ...f, repo_url: event.target.value }))}
              placeholder="https://github.com/…"
            />
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="project-featured"
              data-testid="project-form-featured"
              checked={form.featured}
              onCheckedChange={(checked) => setForm((f) => ({ ...f, featured: checked === true }))}
            />
            <Label htmlFor="project-featured" className="font-normal">
              Destacar este proyecto
            </Label>
          </div>

          <DialogFooter>
            <Button
              data-testid="project-form-cancel-button"
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancelar
            </Button>
            <Button data-testid="project-form-submit-button" type="submit" disabled={isPending}>
              {isPending ? "Guardando…" : project ? "Guardar cambios" : "Crear proyecto"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
