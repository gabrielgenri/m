"""CRUD + ordering + link-health for the launcher's project modules — all under /api/projects."""

import asyncio
from datetime import datetime
from typing import List, Literal, Optional

import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from lib.db import db
from models.project import Project, ProjectCreate, utc_now

router = APIRouter(tags=["projects"])


@router.get("/projects", response_model=List[Project])
async def list_projects():
    docs = await db.projects.find().sort([("position", 1), ("created_at", 1)]).to_list(1000)
    return [Project(**doc) for doc in docs]


class LinkHealth(BaseModel):
    project_id: str
    status: Literal["ok", "error"]
    http_status: Optional[int] = None
    checked_at: datetime


async def _check_link(client: httpx.AsyncClient, project: dict) -> Optional[LinkHealth]:
    url = project.get("live_url")
    if not url:
        return None
    try:
        response = await client.head(url)
        if response.status_code >= 400:  # some sites reject HEAD — retry with GET
            response = await client.get(url)
        status = "ok" if response.status_code < 400 else "error"
        return LinkHealth(
            project_id=project["id"], status=status, http_status=response.status_code, checked_at=utc_now()
        )
    except httpx.HTTPError:
        return LinkHealth(project_id=project["id"], status="error", http_status=None, checked_at=utc_now())


# NOTE: registered before /projects/{id} so "health" is never read as an id.
@router.get("/projects/health", response_model=List[LinkHealth])
async def check_links():
    """Ping every project's live_url concurrently and persist the result on each doc."""
    docs = await db.projects.find().to_list(1000)
    async with httpx.AsyncClient(follow_redirects=True, timeout=8) as client:
        results = await asyncio.gather(*(_check_link(client, doc) for doc in docs))
    report = [item for item in results if item is not None]
    for item in report:
        await db.projects.update_one(
            {"id": item.project_id},
            {"$set": {"health": item.status, "health_checked_at": item.checked_at.isoformat()}},
        )
    return report


class ReorderInput(BaseModel):
    ids: list[str] = Field(min_length=1)


@router.post("/projects/reorder", response_model=List[Project])
async def reorder_projects(input: ReorderInput):
    """Set positions 1..n in the exact order of the submitted ids."""
    for position, project_id in enumerate(input.ids, start=1):
        await db.projects.update_one({"id": project_id}, {"$set": {"position": position}})
    docs = await db.projects.find().sort([("position", 1), ("created_at", 1)]).to_list(1000)
    return [Project(**doc) for doc in docs]


@router.get("/projects/{id}", response_model=Project)
async def get_project(id: str):
    doc = await db.projects.find_one({"id": id})
    if not doc:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")
    return Project(**doc)


@router.post("/projects", response_model=Project, status_code=201)
async def create_project(input: ProjectCreate):
    last = await db.projects.find_one(sort=[("position", -1)])
    position = int(last.get("position", 0)) + 1 if last else 1
    project = Project(**input.model_dump(), position=position, updated_at=utc_now())
    # mode="json": HttpUrl -> str and datetimes -> aware ISO strings, BSON-safe on both ends
    await db.projects.insert_one(project.model_dump(mode="json"))
    return project


@router.put("/projects/{id}", response_model=Project)
async def update_project(id: str, input: ProjectCreate):
    existing = await db.projects.find_one({"id": id})
    if not existing:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")
    project = Project(
        id=id,
        **input.model_dump(),
        position=existing.get("position", 0),
        created_at=existing.get("created_at") or utc_now(),
        updated_at=utc_now(),
    )
    await db.projects.replace_one({"id": id}, project.model_dump(mode="json"))
    return project


@router.delete("/projects/{id}", status_code=204)
async def delete_project(id: str):
    result = await db.projects.delete_one({"id": id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")
