# SPEC — Centro de Comando (Gabriel Genri)

## What the app is
Spanish (es-AR, voseo) responsive launcher / control center for Gabriel Genri's web
projects and GitHub repos. Single-page dashboard: editorial masthead + stats bar +
search/filter ribbon + modular project cards. Cards show title, brief description,
category·status eyebrow, access-type badges (Web en vivo / Código fuente) with a
link-health dot, featured star, up/down reorder arrows, edit/delete, and buttons that
open the live site and/or the GitHub repo in a new tab. Full CRUD + reorder + GitHub
import + link-health checks. Default dark theme with light/dark toggle (next-themes).
NO AUTH — the app is public.

## Data model (`projects` collection in Mongo db `app`)
Pydantic: backend/models/project.py (Project / ProjectCreate). TS mirror: frontend/src/types.ts (Project / ProjectInput).
- id: str uuid4 (seed rows use fixed slug ids), title, description, category
- live_url / repo_url: optional HttpUrl; at least ONE required (422 otherwise)
- status: "active" | "stable" | "archive" (Spanish labels: Activo/Estable/Archivo)
- featured: bool (amber star), position: int (auto max+1 on create; set by reorder)
- created_at/updated_at: aware UTC stored as ISO strings
- access_type: computed ("live"|"repo"|"both") from which URLs exist — never stored
- health / health_checked_at: written by the health endpoint, not part of the Project model (ignored on read)

## API (all on api_router under /api)
- GET    /api/projects          → list ordered by (position, created_at)
- GET    /api/projects/health   → pings every live_url concurrently (httpx, HEAD→GET
                                  fallback, 8s timeout), returns [{project_id, status
                                  "ok"|"error", http_status, checked_at}], persists health
                                  on each doc. Registered BEFORE /projects/{id}.
- POST   /api/projects/reorder  → body {ids: [id, ...]} sets positions 1..n in that order
- GET    /api/projects/{id}     → 404 "Proyecto no encontrado" if missing
- POST   /api/projects          → 201; 422 if no URL / bad body
- PUT    /api/projects/{id}     → full replace (form sends every field)
- DELETE /api/projects/{id}     → 204; hard delete, narrowly filtered by id, only fires
                                  from the UI confirm dialog (explicit user action)
- GET    /api/github/repo?url=  → GitHub repo lookup for the import flow: {name,
                                  description, html_url, live_url (Pages URL if has_pages,
                                  user-site repos handled), language}; 422 non-GitHub URL,
                                  404 unknown repo, 502 GitHub unreachable

## Seed (backend/seed.py — idempotent, run `cd /app/backend && python seed.py`)
The 9 requested modules with VERIFIED URLs (user confirmed the mapping):
1. Ecosistema — live https://gabrielgenri.github.io/ecosistema/ · repo github.com/gabrielgenri/ecosistema · Núcleo · active · featured
2. El Independiente — live https://gabrielgenri.github.io/elindependiente/ · repo github.com/gabrielgenri/elindependiente · Editorial · active · featured
3. Madre v1 — live https://gabrielgenri.github.io/madre/ · repo github.com/gabrielgenri/madre · Núcleo · archive
4. Madre v2 — live https://gabrielgenri.github.io/madrev2/ · repo github.com/gabrielgenri/madrev2 · Núcleo · stable
5. Madre v3 — NO live site (404 verified) · repo github.com/gabrielgenri/madrev3 · Núcleo · active · featured (repo-only card)
6. Escúchame — live https://gabrielgenri.github.io/Escuchame/ · repo github.com/gabrielgenri/Escuchame · Audio · active
7. RSSv4 — live https://gabrielgenri.github.io/RSSv4/ · repo github.com/gabrielgenri/RSSv4 · Datos & Feeds · active
8. Monitor — live https://gabrielgenri.github.io/Monitor/ · repo github.com/gabrielgenri/Monitor · Monitoreo · active · featured
9. El Independiente — Madre v1 — live https://gabrielgenri.github.io/elindependiente/madrev1.html · repo github.com/gabrielgenri/elindependiente · Editorial · archive

## Frontend
- Single route (also catch-all): src/pages/Home.tsx; components in src/components/:
  AppHeader (brand, "En línea" ping, theme-toggle-button, github-import-button,
  add-project-button), StatsBar, FilterBar (project-search-input,
  filter-chip-all/live/repo/both, project-category-filter), ProjectCard
  (project-card-{id}, project-move-up/down-{id}, project-live-link-{id},
  project-repo-link-{id}, project-edit-button-{id}, project-delete-button-{id},
  health-dot-{id}), ProjectDialog (project-modal-form, project-form-*, accepts
  prefill from the import flow), DeleteConfirmDialog (delete-confirm-submit-button),
  GithubImportDialog (github-import-url-input, -search-button, -use-button).
- TanStack Query: hooks in src/hooks/useProjects.ts — ["projects"] (CRUD + reorder,
  reorder applies setQueryData for instant feedback) and ["link-health"]
  (staleTime 60s, no refetchOnWindowFocus; manual refresh via refresh-health-button).
- Reorder arrows act on the FULL list order (works while filtered); disabled at the
  ends and while a reorder is in flight.
- Health dot on the "Web en vivo" badge: green ok / red error / gray unchecked,
  tooltip shows HTTP status.
- Footer card links to https://github.com/gabrielgenri (footer-github-link).
- Search is accent-insensitive (normalizeText): "escuchame" matches "Escúchame".
- Access filter chips: "live"=has live_url, "repo"=has repo_url, "both"=has both.
- Page never gates on fetch: shell/masthead render always; grid region shows
  skeleton → error panel with retry → terminal-style empty state with reset.
- Theme: next-themes, defaultTheme dark; fonts: Geist (sans), Space Grotesk
  (heading), JetBrains Mono (mono) — all @fontsource-variable.
- index.css: Tailwind v4 tokens — dark #0B0F17 canvas / #111827 cards / #2563EB
  primary; light #F8FAFC / #FFFFFF / #2563EB.

## Credentials
None — no auth of any kind. The app is a public launcher.
