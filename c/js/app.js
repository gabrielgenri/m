/**
 * CENTRO DE CONTROL // ECOSISTEMA GABRIEL GENRI (js/app.js)
 * Arquitectura SPA con carga desde data/projects.json, persistencia local en tiempo real,
 * exportación/importación directa de JSON y edición en vivo del documento JSON.
 */
(function () {
  'use strict';

  const JSON_DATA_URL = './data/projects.json';
  const STORAGE_KEY = 'gg_control_ecosistema_json_v3';
  const THEME_KEY = 'gg_control_theme';

  // Respaldo embebido en caso de abrir el HTML mediante protocolo file:// sin servidor HTTP
  const FALLBACK_PROJECTS = [
    {
      id: 'mod-ecosistema',
      title: 'Ecosistema',
      description: 'Portal articulador y mapa interactivo de proyectos, plataformas editoriales y desarrollos tecnológicos.',
      category: 'Ecosistema',
      live_url: 'https://gabrielgenri.github.io/Ecosistema/',
      repo_url: 'https://github.com/gabrielgenri/Ecosistema',
      stack: 'Portal · Arquitectura Web',
      primary_action: 'live'
    },
    {
      id: 'mod-el-independiente',
      title: 'El Independiente',
      description: 'Edición digital, cobertura periodística y arquitectura de lectura enfocada en claridad editorial.',
      category: 'Periodismo & Media',
      live_url: 'https://gabrielgenri.github.io/elindependiente/',
      repo_url: 'https://github.com/gabrielgenri/elindependiente',
      stack: 'Editorial · Frontend',
      primary_action: 'live'
    },
    {
      id: 'mod-madre-v1',
      title: 'Madre v1',
      description: 'Primera iteración funcional del sistema base Madre: estructura modular y despliegue inicial.',
      category: 'Serie Madre',
      live_url: 'https://gabrielgenri.github.io/Madre/',
      repo_url: 'https://github.com/gabrielgenri/Madre',
      stack: 'Core v1 · Web App',
      primary_action: 'live'
    },
    {
      id: 'mod-madre-v2',
      title: 'Madre v2',
      description: 'Segunda generación de Madre con mejoras en flujo de datos, interfaz adaptativa y rendimiento.',
      category: 'Serie Madre',
      live_url: 'https://gabrielgenri.github.io/madrev2/',
      repo_url: 'https://github.com/gabrielgenri/Madrev2',
      stack: 'Core v2 · Iteración',
      primary_action: 'live'
    },
    {
      id: 'mod-madre-v3',
      title: 'Madre v3',
      description: 'Evolución arquitectónica de tercera generación en desarrollo activo directamente en repositorio.',
      category: 'Serie Madre',
      live_url: 'https://gabrielgenri.github.io/Madrev3/',
      repo_url: 'https://github.com/gabrielgenri/Madrev3',
      stack: 'Repositorio · Core v3',
      primary_action: 'live'
    },
    {
      id: 'mod-escuchame',
      title: 'Escúchame',
      description: 'Herramienta web orientada a accesibilidad sonora, lectura asistida y síntesis de voz en navegador.',
      category: 'Utilidades & Audio',
      live_url: 'https://gabrielgenri.github.io/Escuchame/',
      repo_url: 'https://github.com/gabrielgenri/Escuchame',
      stack: 'Web Speech · Audio',
      primary_action: 'live'
    },
    {
      id: 'mod-rssv4',
      title: 'RSSv4',
      description: 'Agregador y lector táctico de fuentes RSS de cuarta versión para seguimiento informativo sin ruido.',
      category: 'Periodismo & Media',
      live_url: 'https://gabrielgenri.github.io/RSSv4/',
      repo_url: 'https://github.com/gabrielgenri/RSSv4',
      stack: 'Feeds · Parser XML/JSON',
      primary_action: 'live'
    },
    {
      id: 'mod-monitor',
      title: 'Monitor 1',
      description: 'Tablero de observación, métricas y seguimiento operativo de variables y fuentes en tiempo real.',
      category: 'Monitoreo & Datos',
      live_url: 'https://gabrielgenri.github.io/Monitor/',
      repo_url: 'https://github.com/gabrielgenri/Monitor',
      stack: 'Dashboard · Telemetría',
      primary_action: 'live'
    },
    {
      id: 'mod-ei-madre-v1',
      title: 'El Independiente — Madre v1',
      description: 'Integración editorial que acopla la identidad de El Independiente sobre el motor estructural Madre v1.',
      category: 'Periodismo & Media',
      live_url: 'https://gabrielgenri.github.io/El-Independiente-Madre-v1/',
      repo_url: 'https://github.com/gabrielgenri/El-Independiente-Madre-v1',
      stack: 'Integración · Editorial',
      primary_action: 'live'
    },
    {
      id: 'mod-1796160550956',
      title: 'Ecosistema Design',
      description: 'Prototipo de diseño y arquitectura visual para El Independiente sobre estructura Madre.',
      category: 'Periodismo & Media',
      live_url: 'https://gabrielgenri.github.io/elindependiente/madre/design.html',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796160603982',
      title: 'Editor 1',
      description: 'Entorno de edición editorial integrado en el módulo Madre de El Independiente.',
      category: 'Ecosistema',
      live_url: 'https://gabrielgenri.github.io/elindependiente/madre/editor.html',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796160668544',
      title: 'm',
      description: 'Desarrollo modular experimental y utilidades de arquitectura frontend.',
      category: 'Ecosistema',
      live_url: 'https://gabrielgenri.github.io/m/',
      repo_url: 'https://github.com/gabrielgenri/m',
      stack: 'TypeScript · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796162043278',
      title: 'HELP',
      description: 'Documentación técnica y guía de referencia rápida del sistema Madre.',
      category: 'Ecosistema',
      live_url: 'https://gabrielgenri.github.io/madre/help/',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796162165531',
      title: 'Code',
      description: 'Visor de código, fragmentos y estructura interna dentro de la documentación de Madre.',
      category: 'Ecosistema',
      live_url: 'https://gabrielgenri.github.io/madre/help/code.html',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796162346352',
      title: 'Diseño',
      description: 'Sistema de diseño y maquetación visual de la segunda generación Madre v2.',
      category: 'Ecosistema',
      live_url: 'https://gabrielgenri.github.io/madrev2/diseno/design.html',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796162428954',
      title: 'Editor 2',
      description: 'Segunda iteración del editor visual y de contenidos integrado en Madre v2.',
      category: 'Ecosistema',
      live_url: 'https://gabrielgenri.github.io/madrev2/diseno/editor.html',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796162680938',
      title: 'Audio V5',
      description: 'Módulo de procesamiento y reproducción de audio versión 5 dentro de Madre v2.',
      category: 'Utilidades & Audio',
      live_url: 'https://gabrielgenri.github.io/madrev2/audio/audiov5.html',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    },
    {
      id: 'mod-1796162820798',
      title: 'Monitor 2',
      description: 'Panel secundario de monitoreo y telemetría integrado en la suite Madre v2.',
      category: 'Monitoreo & Datos',
      live_url: 'https://gabrielgenri.github.io/madrev2/monitor/index.html',
      repo_url: '',
      stack: 'Web · GitHub',
      primary_action: 'live'
    }
  ];

  // Estado global de la aplicación
  const state = {
    projects: [],
    healthMap: {},
    searchQuery: '',
    accessFilter: 'all',
    categoryFilter: 'all',
    isReordering: false,
    deleteTargetId: null,
    fileHandle: null // Soporte opcional para File System Access API (guardar directo en data/projects.json)
  };

  // ========================================================================
  // Utilidades
  // ========================================================================
  function normalizeText(str) {
    return (str || '')
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function getAccessType(project) {
    const hasLive = Boolean(project.live_url && project.live_url.trim());
    const hasRepo = Boolean(project.repo_url && project.repo_url.trim());
    if (hasLive && hasRepo) return 'dual';
    if (hasLive) return 'live';
    return 'code';
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    const colors = {
      success: 'border-emerald-500/40 bg-white dark:bg-obsidian-900 text-zinc-900 dark:text-zinc-100',
      error: 'border-rose-500/40 bg-white dark:bg-obsidian-900 text-zinc-900 dark:text-zinc-100',
      info: 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-obsidian-900 text-zinc-900 dark:text-zinc-100'
    };
    const dotColors = {
      success: 'bg-emerald-500',
      error: 'bg-rose-500',
      info: 'bg-indigo-500'
    };

    toast.className = `toast-enter pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs font-medium ${colors[type] || colors.info}`;
    toast.innerHTML = `
      <span class="w-2 h-2 rounded-full shrink-0 ${dotColors[type] || dotColors.info}"></span>
      <span class="flex-1">${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  // ========================================================================
  // Capa de Datos JSON (Lectura desde data/projects.json + CRUD sobre JSON)
  // ========================================================================
  async function fetchSeedJson() {
    try {
      const response = await fetch(`${JSON_DATA_URL}?t=${Date.now()}`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store'
      });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          return data;
        }
      }
    } catch (_) {
      // Si se abre sin servidor HTTP (file://), usamos el respaldo embebido
    }
    return JSON.parse(JSON.stringify(FALLBACK_PROJECTS));
  }

  async function loadProjectsFromJson() {
    // 1. Verificar si ya existe una sesión editada en localStorage
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.projects = parsed;
          return;
        }
      }
    } catch (_) {}

    // 2. Cargar desde el archivo físico data/projects.json
    const seed = await fetchSeedJson();
    state.projects = seed;
    await persistJsonState();
  }

  async function persistJsonState() {
    const jsonString = JSON.stringify(state.projects, null, 2);

    // Guardar en localStorage como almacén activo del navegador
    try {
      localStorage.setItem(STORAGE_KEY, jsonString);
    } catch (_) {}

    // Si el usuario vinculó el archivo físico data/projects.json con File System Access API, escribirlo en disco
    if (state.fileHandle) {
      try {
        const writable = await state.fileHandle.createWritable();
        await writable.write(jsonString);
        await writable.close();
      } catch (_) {
        state.fileHandle = null;
      }
    }
  }

  // Exportar el estado actual a descarga de projects.json
  function downloadProjectsJson() {
    const jsonString = JSON.stringify(state.projects, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'projects.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Archivo projects.json descargado correctamente', 'success');
  }

  // Cargar un archivo .json externo desde el equipo
  function handleJsonFileUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (!Array.isArray(parsed)) {
          throw new Error('El archivo JSON debe contener un arreglo de módulos [...]');
        }
        state.projects = parsed.map((item, idx) => ({
          id: item.id || `mod-${Date.now()}-${idx}`,
          title: String(item.title || 'Sin título'),
          description: String(item.description || ''),
          category: String(item.category || 'Ecosistema'),
          live_url: String(item.live_url || ''),
          repo_url: String(item.repo_url || ''),
          stack: String(item.stack || 'Web · GitHub'),
          primary_action: item.primary_action || 'auto'
        }));
        await persistJsonState();
        renderProjects();
        checkAllLinksHealth(false);
        showToast(`JSON cargado: ${state.projects.length} módulos activos`, 'success');
      } catch (err) {
        showToast(`Error al leer JSON: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file, 'UTF-8');
  }

  // ========================================================================
  // Modal Inspector / Editor Crudo de JSON
  // ========================================================================
  function openRawJsonModal() {
    const modal = document.getElementById('modal-raw-json');
    const textarea = document.getElementById('raw-json-textarea');
    textarea.value = JSON.stringify(state.projects, null, 2);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeRawJsonModal() {
    const modal = document.getElementById('modal-raw-json');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  async function saveRawJsonEditor() {
    const textarea = document.getElementById('raw-json-textarea');
    try {
      const parsed = JSON.parse(textarea.value);
      if (!Array.isArray(parsed)) {
        throw new Error('La raíz del JSON debe ser un array [ ... ]');
      }
      state.projects = parsed;
      await persistJsonState();
      closeRawJsonModal();
      renderProjects();
      checkAllLinksHealth(false);
      showToast('Estructura JSON actualizada y sincronizada', 'success');
    } catch (err) {
      showToast(`JSON inválido: ${err.message}`, 'error');
    }
  }

  function copyJsonToClipboard() {
    const textarea = document.getElementById('raw-json-textarea');
    textarea.select();
    textarea.setSelectionRange(0, 999999);
    try {
      document.execCommand('copy');
      showToast('JSON copiado al portapapeles', 'info');
    } catch (_) {
      showToast('No se pudo copiar el JSON', 'error');
    }
  }

  // ========================================================================
  // Verificación de Salud HTTP de Enlaces
  // ========================================================================
  async function checkAllLinksHealth(notify = false) {
    const refreshIcon = document.getElementById('health-refresh-icon');
    const summaryEl = document.getElementById('health-status-summary');
    if (refreshIcon) refreshIcon.classList.add('spin-icon');
    if (summaryEl) summaryEl.textContent = 'Comprobando disponibilidad HTTP...';

    const liveProjects = state.projects.filter((p) => p.live_url && p.live_url.trim());
    liveProjects.forEach((p) => {
      state.healthMap[p.id] = { status: 'checking', code: '...', latency: null };
    });
    renderProjects();

    await Promise.all(
      liveProjects.map(async (project) => {
        const start = performance.now();
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6500);
        try {
          await fetch(project.live_url, {
            method: 'HEAD',
            mode: 'no-cors',
            cache: 'no-store',
            signal: controller.signal
          });
          clearTimeout(timeoutId);
          const ms = Math.round(performance.now() - start);
          state.healthMap[project.id] = {
            status: 'ok',
            code: '200 OK',
            latency: ms
          };
        } catch (err) {
          clearTimeout(timeoutId);
          state.healthMap[project.id] = {
            status: 'error',
            code: err.name === 'AbortError' ? 'TIMEOUT' : 'UNREACHABLE',
            latency: null
          };
        }
      })
    );

    if (refreshIcon) refreshIcon.classList.remove('spin-icon');

    const okCount = liveProjects.filter((p) => state.healthMap[p.id]?.status === 'ok').length;
    const nowStr = new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (summaryEl) {
      summaryEl.textContent = `${okCount}/${liveProjects.length} enlaces operativos · Último ping ${nowStr}`;
    }

    renderProjects();
    if (notify) {
      showToast(`Verificación completada: ${okCount}/${liveProjects.length} sitios en vivo operativos`, 'success');
    }
  }

  // ========================================================================
  // Reordenación en el JSON
  // ========================================================================
  async function moveProject(index, direction) {
    if (state.isReordering) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= state.projects.length) return;

    state.isReordering = true;
    const updated = [...state.projects];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    state.projects = updated;

    await persistJsonState();
    state.isReordering = false;
    renderProjects();
    showToast(`Orden actualizado en JSON: "${moved.title}"`, 'info');
  }

  // ========================================================================
  // Renderizado de UI
  // ========================================================================
  function updateStats() {
    const total = state.projects.length;
    const live = state.projects.filter((p) => Boolean(p.live_url && p.live_url.trim())).length;
    const codeOnly = total - live;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-live').textContent = live;
    document.getElementById('stat-code').textContent = codeOnly;
  }

  function getFilteredProjects() {
    const query = normalizeText(state.searchQuery);

    return state.projects.filter((project) => {
      const access = getAccessType(project);
      if (state.accessFilter !== 'all' && access !== state.accessFilter) {
        return false;
      }
      if (state.categoryFilter !== 'all' && project.category !== state.categoryFilter) {
        return false;
      }
      if (query) {
        const haystack = normalizeText(
          `${project.title} ${project.description} ${project.category} ${project.stack} ${project.live_url}`
        );
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function renderProjects() {
    updateStats();
    const grid = document.getElementById('projects-grid');
    const emptyState = document.getElementById('empty-state');
    const filtered = getFilteredProjects();
    const isFiltered =
      Boolean(state.searchQuery.trim()) ||
      state.accessFilter !== 'all' ||
      state.categoryFilter !== 'all';

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');

    grid.innerHTML = filtered
      .map((project, visualIdx) => {
        const realIndex = state.projects.findIndex((p) => p.id === project.id);
        const isFirst = realIndex === 0;
        const isLast = realIndex === state.projects.length - 1;
        const access = getAccessType(project);
        const hasLive = Boolean(project.live_url && project.live_url.trim());
        const hasRepo = Boolean(project.repo_url && project.repo_url.trim());
        const health = state.healthMap[project.id] || { status: hasLive ? 'checking' : 'none', code: 'N/A' };

        let accessBadge = '';
        if (access === 'dual') {
          accessBadge = `
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Dual · Web + Código
            </span>`;
        } else if (access === 'live') {
          accessBadge = `
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Web en vivo
            </span>`;
        } else {
          accessBadge = `
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              <span class="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              Código
            </span>`;
        }

        let healthDotHtml = '';
        if (hasLive) {
          const dotClass =
            health.status === 'ok'
              ? 'bg-emerald-500'
              : health.status === 'error'
              ? 'bg-rose-500'
              : 'bg-zinc-400';
          const ringHtml =
            health.status === 'ok'
              ? '<span class="beacon-ring absolute inset-0 rounded-full bg-emerald-500"></span>'
              : '';
          const tooltipLabel =
            health.status === 'ok'
              ? `HTTP ${health.code}${health.latency ? ` · ${health.latency}ms` : ''}`
              : health.status === 'error'
              ? `Estado: ${health.code}`
              : 'Comprobando enlace...';

          healthDotHtml = `
            <div class="tooltip-container inline-flex items-center">
              <span class="relative flex h-2.5 w-2.5 cursor-help" tabindex="0" aria-label="${escapeHtml(tooltipLabel)}">
                ${ringHtml}
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 ${dotClass}"></span>
              </span>
              <span class="tooltip-text pointer-events-none absolute bottom-full right-0 mb-2 px-2.5 py-1 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-[11px] font-mono whitespace-nowrap shadow-lg z-20">
                ${escapeHtml(tooltipLabel)}
              </span>
            </div>
          `;
        }

        let actionButtonsHtml = '';
        if (hasLive && hasRepo) {
          actionButtonsHtml = `
            <a
              href="${escapeHtml(project.live_url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span>Abrir sitio</span>
              <svg class="w-3.5 h-3.5 opacity-80" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
            <a
              href="${escapeHtml(project.repo_url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25 transition-colors"
              title="Ver repositorio en GitHub"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
              <span>Código</span>
            </a>
          `;
        } else if (hasLive) {
          actionButtonsHtml = `
            <a
              href="${escapeHtml(project.live_url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
              <span>Abrir sitio web</span>
              <svg class="w-3.5 h-3.5 opacity-80" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          `;
        } else {
          actionButtonsHtml = `
            <a
              href="${escapeHtml(project.repo_url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-colors"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
              <span>Ver código</span>
            </a>
          `;
        }

        return `
          <article
            class="card-animate group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-obsidian-900 border border-zinc-200/90 dark:border-zinc-800/90 hover:border-zinc-300 dark:hover:border-zinc-700 p-5 shadow-sm hover:shadow-md transition-all"
            style="animation-delay: ${Math.min(visualIdx * 30, 280)}ms"
          >
            <div>
              <div class="flex items-center justify-between gap-2 mb-3.5">
                <div class="flex items-center gap-2">
                  ${accessBadge}
                  ${healthDotHtml}
                </div>

                <div class="flex items-center gap-0.5">
                  <button
                    type="button"
                    data-action="move-up"
                    data-index="${realIndex}"
                    ${isFirst || isFiltered || state.isReordering ? 'disabled' : ''}
                    aria-label="Subir módulo"
                    title="${isFiltered ? 'Desactiva los filtros para reordenar' : 'Subir posición'}"
                    class="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-obsidian-800 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    data-action="move-down"
                    data-index="${realIndex}"
                    ${isLast || isFiltered || state.isReordering ? 'disabled' : ''}
                    aria-label="Bajar módulo"
                    title="${isFiltered ? 'Desactiva los filtros para reordenar' : 'Bajar posición'}"
                    class="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-obsidian-800 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    data-action="edit"
                    data-id="${escapeHtml(project.id)}"
                    aria-label="Editar módulo"
                    title="Editar módulo"
                    class="p-1.5 rounded-lg text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-obsidian-800 transition-colors"
                  >
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    data-action="delete"
                    data-id="${escapeHtml(project.id)}"
                    aria-label="Eliminar módulo"
                    title="Eliminar módulo"
                    class="p-1.5 rounded-lg text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-obsidian-800 transition-colors"
                  >
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </div>
              </div>

              <div class="mb-2">
                <div class="text-[11px] font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  ${escapeHtml(project.category || 'Módulo')}
                </div>
                <h3 class="font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-white mt-0.5">
                  ${escapeHtml(project.title)}
                </h3>
              </div>

              <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                ${escapeHtml(project.description)}
              </p>
            </div>

            <div class="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
              <div class="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mb-3">
                <span>${escapeHtml(project.stack || 'GitHub')}</span>
                <span class="truncate max-w-[160px] opacity-75">
                  ${escapeHtml((project.live_url || project.repo_url || '').replace(/^https?:\/\//, ''))}
                </span>
              </div>

              <div class="flex items-center gap-2">
                ${actionButtonsHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ========================================================================
  // CRUD: Modales Crear, Editar y Eliminar sobre JSON
  // ========================================================================
  function openProjectModal(project = null, prefill = null) {
    const modal = document.getElementById('modal-project');
    const titleEl = document.getElementById('modal-project-title');

    document.getElementById('field-id').value = project ? project.id : '';
    document.getElementById('field-title').value = project ? project.title : prefill?.title || '';
    document.getElementById('field-category').value = project ? project.category : prefill?.category || 'Ecosistema';
    document.getElementById('field-description').value = project ? project.description : prefill?.description || '';
    document.getElementById('field-live-url').value = project ? project.live_url || '' : prefill?.live_url || '';
    document.getElementById('field-repo-url').value = project ? project.repo_url || '' : prefill?.repo_url || '';
    document.getElementById('field-stack').value = project ? project.stack || '' : prefill?.stack || '';
    document.getElementById('field-primary').value = project ? project.primary_action || 'auto' : 'auto';

    titleEl.textContent = project ? `Editar: ${project.title}` : prefill ? 'Nuevo módulo (importado)' : 'Nuevo módulo';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.getElementById('field-title').focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById('modal-project');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  async function handleProjectSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('field-id').value.trim();
    const title = document.getElementById('field-title').value.trim();
    const category = document.getElementById('field-category').value;
    const description = document.getElementById('field-description').value.trim();
    const live_url = document.getElementById('field-live-url').value.trim();
    const repo_url = document.getElementById('field-repo-url').value.trim();
    const stack = document.getElementById('field-stack').value.trim() || 'Web · GitHub';
    const primary_action = document.getElementById('field-primary').value;

    if (!live_url && !repo_url) {
      showToast('Debes indicar al menos una URL (Web en vivo o Repositorio).', 'error');
      return;
    }

    const payload = {
      id: id || `mod-${Date.now()}`,
      title,
      category,
      description,
      live_url,
      repo_url,
      stack,
      primary_action
    };

    if (id) {
      const idx = state.projects.findIndex((p) => p.id === id);
      if (idx !== -1) {
        state.projects[idx] = payload;
      }
      showToast(`Módulo "${title}" actualizado en JSON`, 'success');
    } else {
      state.projects.push(payload);
      showToast(`Módulo "${title}" añadido al JSON`, 'success');
    }

    await persistJsonState();
    closeProjectModal();
    renderProjects();
    if (live_url) {
      checkAllLinksHealth(false);
    }
  }

  // Importar desde GitHub
  function openGithubModal() {
    const modal = document.getElementById('modal-github');
    document.getElementById('github-url-input').value = '';
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.getElementById('github-url-input').focus();
  }

  function closeGithubModal() {
    const modal = document.getElementById('modal-github');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function parseGithubSlug(input) {
    const clean = input.trim().replace(/\.git$/, '').replace(/\/$/, '');
    const match = clean.match(/github\.com\/([^/]+)\/([^/]+)/i);
    if (match) return { owner: match[1], repo: match[2] };
    const parts = clean.split('/').filter(Boolean);
    if (parts.length === 2) return { owner: parts[0], repo: parts[1] };
    return null;
  }

  async function handleGithubImport(e) {
    e.preventDefault();
    const rawInput = document.getElementById('github-url-input').value;
    const parsed = parseGithubSlug(rawInput);

    if (!parsed) {
      showToast('Formato inválido. Usa https://github.com/usuario/repositorio', 'error');
      return;
    }

    const submitBtn = document.getElementById('btn-submit-github');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Consultando...';

    try {
      const ghRes = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}`);
      if (!ghRes.ok) {
        throw new Error('No se encontró el repositorio público en GitHub');
      }
      const ghJson = await ghRes.json();
      const detectedPagesUrl = ghJson.has_pages
        ? ghJson.homepage || `https://${parsed.owner.toLowerCase()}.github.io/${ghJson.name}/`
        : ghJson.homepage || '';

      const repoData = {
        title: ghJson.name,
        description: ghJson.description || `Repositorio ${ghJson.full_name} en GitHub.`,
        repo_url: ghJson.html_url,
        live_url: detectedPagesUrl,
        stack: ghJson.language ? `${ghJson.language} · GitHub` : 'GitHub Repository',
        category: 'Ecosistema'
      };

      closeGithubModal();
      openProjectModal(null, repoData);
      showToast(`Datos importados desde ${parsed.owner}/${parsed.repo}`, 'success');
    } catch (err) {
      showToast(err.message || 'Error al consultar GitHub', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  }

  // Eliminación
  function openDeleteModal(projectId) {
    const project = state.projects.find((p) => p.id === projectId);
    if (!project) return;
    state.deleteTargetId = projectId;
    document.getElementById('delete-modal-text').textContent =
      `¿Deseas eliminar "${project.title}" del almacén JSON? Esta acción no afecta al repositorio en GitHub.`;
    const modal = document.getElementById('modal-delete');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeDeleteModal() {
    state.deleteTargetId = null;
    const modal = document.getElementById('modal-delete');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  async function confirmDelete() {
    const id = state.deleteTargetId;
    if (!id) return;
    const removed = state.projects.find((p) => p.id === id);
    state.projects = state.projects.filter((p) => p.id !== id);
    await persistJsonState();

    closeDeleteModal();
    renderProjects();
    if (removed) {
      showToast(`Módulo "${removed.title}" eliminado del JSON`, 'info');
    }
  }

  // Tema Claro / Oscuro
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }

  function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.classList.toggle('dark');
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  }

  // ========================================================================
  // Inicialización
  // ========================================================================
  document.addEventListener('DOMContentLoaded', async () => {
    initTheme();
    await loadProjectsFromJson();
    renderProjects();
    checkAllLinksHealth(false);

    document.getElementById('btn-theme-toggle').addEventListener('click', toggleTheme);

    document.getElementById('search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProjects();
    });

    document.querySelectorAll('.access-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.accessFilter = btn.dataset.accessFilter;
        document.querySelectorAll('.access-filter-btn').forEach((b) => {
          b.classList.remove('bg-white', 'dark:bg-obsidian-800', 'text-zinc-900', 'dark:text-white', 'shadow-sm');
          b.classList.add('text-zinc-600', 'dark:text-zinc-400');
        });
        btn.classList.add('bg-white', 'dark:bg-obsidian-800', 'text-zinc-900', 'dark:text-white', 'shadow-sm');
        btn.classList.remove('text-zinc-600', 'dark:text-zinc-400');
        renderProjects();
      });
    });

    document.getElementById('category-filter').addEventListener('change', (e) => {
      state.categoryFilter = e.target.value;
      renderProjects();
    });

    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      state.searchQuery = '';
      state.accessFilter = 'all';
      state.categoryFilter = 'all';
      document.getElementById('search-input').value = '';
      document.getElementById('category-filter').value = 'all';
      document.querySelector('[data-access-filter="all"]').click();
    });

    document.getElementById('btn-check-health').addEventListener('click', () => {
      checkAllLinksHealth(true);
    });

    // Controles JSON (Exportar, Importar archivo .json, Ver/Editar JSON crudo)
    document.getElementById('btn-export-json').addEventListener('click', downloadProjectsJson);

    const fileInput = document.getElementById('json-file-input');
    document.getElementById('btn-import-json-file').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      handleJsonFileUpload(file);
      fileInput.value = '';
    });

    document.getElementById('btn-view-raw-json').addEventListener('click', openRawJsonModal);
    document.getElementById('btn-close-raw-json').addEventListener('click', closeRawJsonModal);
    document.getElementById('btn-cancel-raw-json').addEventListener('click', closeRawJsonModal);
    document.getElementById('btn-save-raw-json').addEventListener('click', saveRawJsonEditor);
    document.getElementById('btn-copy-raw-json').addEventListener('click', copyJsonToClipboard);

    // Delegación de eventos en tarjetas
    document.getElementById('projects-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;

      if (action === 'move-up') {
        moveProject(Number(btn.dataset.index), -1);
      } else if (action === 'move-down') {
        moveProject(Number(btn.dataset.index), 1);
      } else if (action === 'edit') {
        const proj = state.projects.find((p) => p.id === btn.dataset.id);
        if (proj) openProjectModal(proj);
      } else if (action === 'delete') {
        openDeleteModal(btn.dataset.id);
      }
    });

    // Modales Crear / Editar
    document.getElementById('btn-open-create').addEventListener('click', () => openProjectModal());
    document.getElementById('btn-close-project-modal').addEventListener('click', closeProjectModal);
    document.getElementById('btn-cancel-project-modal').addEventListener('click', closeProjectModal);
    document.getElementById('form-project').addEventListener('submit', handleProjectSubmit);

    // Modal Importar GitHub
    document.getElementById('btn-open-github-import').addEventListener('click', openGithubModal);
    document.getElementById('btn-close-github-modal').addEventListener('click', closeGithubModal);
    document.getElementById('btn-cancel-github-modal').addEventListener('click', closeGithubModal);
    document.getElementById('form-github-import').addEventListener('submit', handleGithubImport);
    document.querySelectorAll('.quick-repo-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.getElementById('github-url-input').value = pill.dataset.repo;
      });
    });

    // Modal Eliminar
    document.getElementById('btn-cancel-delete').addEventListener('click', closeDeleteModal);
    document.getElementById('btn-confirm-delete').addEventListener('click', confirmDelete);

    // Restaurar desde data/projects.json original
    document.getElementById('btn-restore-defaults').addEventListener('click', async () => {
      localStorage.removeItem(STORAGE_KEY);
      state.projects = await fetchSeedJson();
      await persistJsonState();
      renderProjects();
      checkAllLinksHealth(false);
      showToast('Datos restaurados desde data/projects.json', 'success');
    });
  });
})();
