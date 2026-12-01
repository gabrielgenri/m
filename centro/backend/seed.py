"""Idempotent seed of the nine launcher modules with their verified URLs.

Run: cd /app/backend && python seed.py
Never clobbers projects that already exist (edits made from the app are kept).
"""

import asyncio
from datetime import datetime, timezone

from lib.db import db, ensure_indexes

PROJECTS = [
    {
        "id": "ecosistema",
        "title": "Ecosistema",
        "description": "Portal central del ecosistema: redacción, mapa de proyectos y herramientas conectadas de Gabriel Genri.",
        "category": "Núcleo",
        "live_url": "https://gabrielgenri.github.io/ecosistema/",
        "repo_url": "https://github.com/gabrielgenri/ecosistema",
        "status": "active",
        "featured": True,
    },
    {
        "id": "el-independiente",
        "title": "El Independiente",
        "description": "Aplicación web interactiva con el plan de transformación digital 2026–2030 del diario riojano: periodismo de datos, IA, audiencias propias y archivo histórico.",
        "category": "Editorial",
        "live_url": "https://gabrielgenri.github.io/elindependiente/",
        "repo_url": "https://github.com/gabrielgenri/elindependiente",
        "status": "active",
        "featured": True,
    },
    {
        "id": "madre-v1",
        "title": "Madre v1",
        "description": "El sistema editorial Madre construido desde cero: la primera versión del proyecto.",
        "category": "Núcleo",
        "live_url": "https://gabrielgenri.github.io/madre/",
        "repo_url": "https://github.com/gabrielgenri/madre",
        "status": "archive",
        "featured": False,
    },
    {
        "id": "madre-v2",
        "title": "Madre v2",
        "description": "Segunda generación de Madre, con arquitectura de desarrollo modular.",
        "category": "Núcleo",
        "live_url": "https://gabrielgenri.github.io/madrev2/",
        "repo_url": "https://github.com/gabrielgenri/madrev2",
        "status": "stable",
        "featured": False,
    },
    {
        "id": "madre-v3",
        "title": "Madre v3",
        "description": "Tercera generación del sistema Madre. Todavía sin sitio publicado: por ahora, solo código fuente.",
        "category": "Núcleo",
        "live_url": None,
        "repo_url": "https://github.com/gabrielgenri/madrev3",
        "status": "active",
        "featured": True,
    },
    {
        "id": "escuchame",
        "title": "Escúchame",
        "description": "Plataforma editorial de audio: escuchá, organizá y publicá contenido sonoro.",
        "category": "Audio",
        "live_url": "https://gabrielgenri.github.io/Escuchame/",
        "repo_url": "https://github.com/gabrielgenri/Escuchame",
        "status": "active",
        "featured": False,
    },
    {
        "id": "rss-v4",
        "title": "RSSv4",
        "description": "Arquitectura, crawl completo y síntesis cross-canal: extrae título, copete, imagen y cuerpo completo de cada noticia.",
        "category": "Datos & Feeds",
        "live_url": "https://gabrielgenri.github.io/RSSv4/",
        "repo_url": "https://github.com/gabrielgenri/RSSv4",
        "status": "active",
        "featured": False,
    },
    {
        "id": "monitor",
        "title": "Monitor",
        "description": "Crawler web y lector RSS de La Rioja, catálogo JSON de 53 sitios, SPA móvil con CRUD de URLs y workflow automático.",
        "category": "Monitoreo",
        "live_url": "https://gabrielgenri.github.io/Monitor/",
        "repo_url": "https://github.com/gabrielgenri/Monitor",
        "status": "active",
        "featured": True,
    },
    {
        "id": "el-independiente-madre-v1",
        "title": "El Independiente — Madre v1",
        "description": "Página Madre v1 dentro del portal de El Independiente: la primera iteración integrada del diario.",
        "category": "Editorial",
        "live_url": "https://gabrielgenri.github.io/elindependiente/madrev1.html",
        "repo_url": "https://github.com/gabrielgenri/elindependiente",
        "status": "archive",
        "featured": False,
    },
]


async def main() -> None:
    await ensure_indexes()
    now = datetime.now(timezone.utc).isoformat()
    for position, project in enumerate(PROJECTS, start=1):
        if await db.projects.find_one({"id": project["id"]}):
            continue  # idempotent: keep any edits made from the app
        await db.projects.insert_one({**project, "position": position, "created_at": now, "updated_at": now})
    total = await db.projects.count_documents({})
    print(f"Seed listo: {total} proyectos en la colección.")


if __name__ == "__main__":
    asyncio.run(main())
