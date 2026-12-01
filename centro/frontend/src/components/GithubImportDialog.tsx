import { useState } from "react";
import { Github, Loader2, Search } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { errorMessage } from "@/hooks/useProjects";
import { apiGet } from "@/lib/api";
import type { GithubRepoInfo, ProjectInput } from "@/types";

interface GithubImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Hands the prefilled values over to the create dialog. */
  onImport: (values: Partial<ProjectInput>) => void;
}

export function GithubImportDialog({ open, onOpenChange, onImport }: GithubImportDialogProps) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [found, setFound] = useState<GithubRepoInfo | null>(null);

  function reset() {
    setUrl("");
    setFound(null);
    setLoading(false);
  }

  async function handleSearch() {
    const candidate = url.trim();
    if (!candidate) {
      toast.error("Pegá la URL del repositorio");
      return;
    }
    setLoading(true);
    setFound(null);
    try {
      const info = await apiGet<GithubRepoInfo>(`/github/repo?url=${encodeURIComponent(candidate)}`);
      setFound(info);
    } catch (error) {
      toast.error(errorMessage(error, "No se pudo leer el repositorio"));
    } finally {
      setLoading(false);
    }
  }

  function handleUse() {
    if (!found) return;
    onImport({
      title: found.name,
      description: found.description?.trim() ?? "",
      repo_url: found.html_url,
      live_url: found.live_url,
      category: "Proyecto",
    });
    reset();
    onOpenChange(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
    >
      <DialogContent data-testid="github-import-dialog" className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Importar desde GitHub</DialogTitle>
          <DialogDescription>
            Pegá la URL de un repositorio público: lo buscamos y precompletamos el formulario del nuevo proyecto.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-2">
          <Label htmlFor="github-import-url">URL del repositorio</Label>
          <div className="flex gap-2">
            <Input
              id="github-import-url"
              data-testid="github-import-url-input"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://github.com/usuario/repo"
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleSearch();
                }
              }}
            />
            <Button data-testid="github-import-search-button" onClick={handleSearch} disabled={loading}>
              {loading ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />}
              Buscar
            </Button>
          </div>
        </div>

        {found && (
          <div className="rounded-lg border bg-card p-4">
            <p className="flex items-center gap-2 font-heading font-bold">
              <Github className="size-4 shrink-0" />
              {found.name}
            </p>
            {found.description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{found.description}</p>}
            <div className="mt-2 flex flex-wrap gap-2">
              {found.language && <Badge variant="outline">{found.language}</Badge>}
              {found.live_url && (
                <Badge className="border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  Página publicada
                </Badge>
              )}
            </div>
          </div>
        )}

        <DialogFooter>
          <Button
            data-testid="github-import-cancel-button"
            variant="outline"
            onClick={() => {
              reset();
              onOpenChange(false);
            }}
          >
            Cancelar
          </Button>
          <Button data-testid="github-import-use-button" onClick={handleUse} disabled={!found}>
            Usar estos datos
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
