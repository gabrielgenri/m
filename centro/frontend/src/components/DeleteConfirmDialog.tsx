import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useDeleteProject } from "@/hooks/useProjects";
import type { Project } from "@/types";

interface DeleteConfirmDialogProps {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
}

export function DeleteConfirmDialog({ project, onOpenChange }: DeleteConfirmDialogProps) {
  const deleteProject = useDeleteProject();

  return (
    <Dialog open={project !== null} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Eliminar proyecto</DialogTitle>
          <DialogDescription>
            ¿Seguro que querés eliminar «{project?.title}»? Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            data-testid="delete-confirm-cancel-button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={deleteProject.isPending}
          >
            Cancelar
          </Button>
          <Button
            data-testid="delete-confirm-submit-button"
            variant="destructive"
            disabled={deleteProject.isPending}
            onClick={() => {
              if (project) deleteProject.mutate(project, { onSuccess: () => onOpenChange(false) });
            }}
          >
            {deleteProject.isPending ? "Eliminando…" : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
