// Hand-written mirrors of the Pydantic models in backend/models/project.py and
// backend/routers/{projects,github}.py. Nothing infers across the HTTP boundary —
// keep these in sync in the same edit.

export type AccessType = "live" | "repo" | "both";
export type ProjectStatus = "active" | "stable" | "archive";

// Mirrors backend/models/project.py :: Project
export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  live_url: string | null;
  repo_url: string | null;
  status: ProjectStatus;
  featured: boolean;
  position: number;
  created_at: string;
  updated_at: string;
  access_type: AccessType;
}

// Mirrors backend/models/project.py :: ProjectCreate (body of POST /projects and PUT /projects/{id})
export interface ProjectInput {
  title: string;
  description: string;
  category: string;
  live_url: string | null;
  repo_url: string | null;
  status: ProjectStatus;
  featured: boolean;
}

// Mirrors backend/routers/projects.py :: LinkHealth (GET /projects/health)
export interface LinkHealth {
  project_id: string;
  status: "ok" | "error";
  http_status: number | null;
  checked_at: string;
}

// Mirrors backend/routers/github.py :: GitHubRepoInfo (GET /github/repo)
export interface GithubRepoInfo {
  name: string;
  description: string | null;
  html_url: string;
  live_url: string | null;
  language: string | null;
}

export const GITHUB_PROFILE_URL = "https://github.com/gabrielgenri";

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  active: "Activo",
  stable: "Estable",
  archive: "Archivo",
};

// Lowercase + accent-stripped, so "escuchame" matches "Escúchame".
export function normalizeText(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
