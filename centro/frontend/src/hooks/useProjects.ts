import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ApiError, apiDelete, apiGet, apiPost, apiPut } from "@/lib/api";
import type { LinkHealth, Project, ProjectInput } from "@/types";

const QUERY_KEY = ["projects"] as const;

// ApiError.body mirrors FastAPI's {"detail": ...} validation/error payloads.
export function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    const detail = (error.body as { detail?: unknown } | null)?.detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) {
      const first = detail[0] as { msg?: string } | undefined;
      if (first?.msg) return first.msg;
    }
  }
  return fallback;
}

export function useProjects() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: () => apiGet<Project[]>("/projects") });
}

export function useLinkHealth() {
  return useQuery({
    queryKey: ["link-health"],
    queryFn: () => apiGet<LinkHealth[]>("/projects/health"),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ProjectInput) => apiPost<Project>("/projects", input),
    onSuccess: (project) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      toast.success(`Proyecto «${project.title}» creado`);
    },
    onError: (error) => toast.error(errorMessage(error, "No se pudo crear el proyecto")),
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: ProjectInput }) =>
      apiPut<Project>(`/projects/${id}`, input),
    onSuccess: (project) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      toast.success(`Proyecto «${project.title}» actualizado`);
    },
    onError: (error) => toast.error(errorMessage(error, "No se pudo actualizar el proyecto")),
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (project: Project) => apiDelete<void>(`/projects/${project.id}`),
    onSuccess: (_, project) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      toast.success(`Proyecto «${project.title}» eliminado`);
    },
    onError: () => toast.error("No se pudo eliminar el proyecto"),
  });
}

export function useReorderProjects() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ids: string[]) => apiPost<Project[]>("/projects/reorder", { ids }),
    onSuccess: (updated) => {
      queryClient.setQueryData(QUERY_KEY, updated); // instant visual reorder
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      toast.success("Orden actualizado");
    },
    onError: () => toast.error("No se pudo actualizar el orden"),
  });
}
