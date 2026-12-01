"""GitHub repo lookup for the "Nuevo desde GitHub" import flow — under /api/github."""

from typing import Optional
from urllib.parse import urlparse

import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(tags=["github"])


class GitHubRepoInfo(BaseModel):
    name: str
    description: Optional[str] = None
    html_url: str
    live_url: Optional[str] = None  # GitHub Pages URL when the repo has a published site
    language: Optional[str] = None


@router.get("/github/repo", response_model=GitHubRepoInfo)
async def get_github_repo(url: str):
    parsed = urlparse(url.strip())
    if parsed.scheme not in ("http", "https") or parsed.netloc not in ("github.com", "www.github.com"):
        raise HTTPException(status_code=422, detail="Ingresá una URL válida de GitHub (github.com/usuario/repo)")
    parts = [part for part in parsed.path.split("/") if part]
    if len(parts) < 2:
        raise HTTPException(status_code=422, detail="Ingresá una URL válida de GitHub (github.com/usuario/repo)")
    owner, repo = parts[0], parts[1]
    if repo.endswith(".git"):
        repo = repo[:-4]

    async with httpx.AsyncClient(follow_redirects=True, timeout=10) as client:
        try:
            response = await client.get(f"https://api.github.com/repos/{owner}/{repo}")
        except httpx.HTTPError:
            raise HTTPException(status_code=502, detail="No se pudo contactar a GitHub")
    if response.status_code == 404:
        raise HTTPException(status_code=404, detail="Repositorio no encontrado")
    if response.status_code != 200:
        raise HTTPException(status_code=502, detail="GitHub respondió con un error")

    data = response.json()
    live_url = None
    if data.get("has_pages"):
        if repo.lower() == f"{owner}.github.io".lower():  # user site: served at the domain root
            live_url = f"https://{owner}.github.io/"
        else:
            live_url = f"https://{owner}.github.io/{data.get('name') or repo}/"
    return GitHubRepoInfo(
        name=data.get("name") or repo,
        description=data.get("description"),
        html_url=data.get("html_url") or f"https://github.com/{owner}/{repo}",
        live_url=live_url,
        language=data.get("language"),
    )
