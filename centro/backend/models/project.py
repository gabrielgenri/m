"""Pydantic models for the launcher's projects — mirrored by frontend/src/types.ts."""

import uuid
from datetime import datetime, timezone
from typing import Literal, Optional

from pydantic import (
    BaseModel,
    Field,
    HttpUrl,
    computed_field,
    field_validator,
    model_validator,
)

AccessType = Literal["live", "repo", "both"]


def utc_now() -> datetime:
    """Aware UTC now — never naive datetimes (they explode on comparison)."""
    return datetime.now(timezone.utc)


class ProjectBase(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    description: str = Field(min_length=1, max_length=600)
    category: str = Field(default="Proyecto", max_length=60)
    live_url: Optional[HttpUrl] = None
    repo_url: Optional[HttpUrl] = None
    status: Literal["active", "stable", "archive"] = "active"
    featured: bool = False

    @field_validator("title", "description", "category", mode="before")
    @classmethod
    def strip_text(cls, value):  # tolerate stray spaces from the form
        return value.strip() if isinstance(value, str) else value

    @field_validator("live_url", "repo_url", mode="before")
    @classmethod
    def blank_to_none(cls, value):  # the form sends "" for untouched URL fields
        if isinstance(value, str):
            return value.strip() or None
        return value

    @model_validator(mode="after")
    def needs_at_least_one_url(self):
        if not self.live_url and not self.repo_url:
            raise ValueError("Ingresá al menos un enlace: sitio web o repositorio")
        return self


class Project(ProjectBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    position: int = 0
    created_at: datetime = Field(default_factory=utc_now)
    updated_at: datetime = Field(default_factory=utc_now)

    @computed_field  # derived from the URLs, so it can never desync from them
    @property
    def access_type(self) -> AccessType:
        if self.live_url and self.repo_url:
            return "both"
        if self.live_url:
            return "live"
        return "repo"


# Request body of POST /api/projects and PUT /api/projects/{id}
ProjectCreate = ProjectBase
