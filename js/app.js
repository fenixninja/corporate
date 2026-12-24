/* Lógica del Hub Corporativo · corporate.fenix.ninja */

(function () {
  const HUB = window.CORPORATE_HUB;
  if (!HUB) return;

  let activeCat = 'all';

  function renderFilters() {
    const el = document.getElementById('hub-filters');
    if (!el) return;
    el.innerHTML = HUB.categories
      .map((c) => {
        const count = c.id === 'all'
          ? HUB.suites.length
          : HUB.suites.filter((s) => s.categories.includes(c.id)).length;
        return `<button type="button" class="btn ${activeCat === c.id ? 'btn-accent' : ''}" data-cat="${c.id}">${c.label} (${count})</button>`;
      })
      .join('');
    el.querySelectorAll('[data-cat]').forEach((btn) =>
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        renderFilters();
        renderSuites();
      })
    );
  }

  function renderSuites() {
    const grid = document.getElementById('suites-grid');
    if (!grid) return;
    const q = (document.getElementById('hub-search')?.value || '').trim().toLowerCase();

    const filtered = HUB.suites.filter((s) => {
      const catOk = activeCat === 'all' || s.categories.includes(activeCat);
      const text = `${s.name} ${s.subtitle} ${s.summary} ${s.tags.join(' ')} ${s.domain}`.toLowerCase();
      const qOk = !q || text.includes(q);
      return catOk && qOk;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="suite-card"><p class="text-muted">No hay suites que coincidan con «${q}».</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (s) => `
        <article class="suite-card" data-suite-id="${s.id}" tabindex="0">
          <div>
            <div class="suite-head">
              <span class="chip chip-accent">${s.code}</span>
              <span class="chip">${s.status}</span>
            </div>
            <h2 class="suite-name">${s.name}</h2>
            <div class="suite-sub">${s.subtitle}</div>
            <p class="suite-summary">${s.summary}</p>

            <div class="specs-grid">
              ${s.specs
                .map(
                  (sp) => `
                  <div class="spec-item">
                    <div class="spec-k">${sp.label}</div>
                    <div class="spec-v">${sp.value}</div>
                  </div>`
                )
                .join('')}
            </div>

            <ul class="highlights">
              ${s.highlights.map((h) => `<li>${h}</li>`).join('')}
            </ul>

            <div class="tags-row">
              ${s.tags.map((t) => `<span class="chip">${t}</span>`).join('')}
            </div>
            <div class="suite-audio-slot"></div>
          </div>

          <div class="actions-row">
            ${s.quickLinks
              .map(
                (lnk) =>
                  `<a href="${lnk.url}" target="_blank" rel="noopener noreferrer" class="btn ${lnk.primary ? 'btn-accent' : ''}">${lnk.label}</a>`
              )
              .join('')}
          </div>
        </article>`
      )
      .join('');

    if (window.CORP_AUDIO && window.CORPORATE_AUDIO_DATA && window.CORPORATE_AUDIO_DATA.suites) {
      grid.querySelectorAll('.suite-card[data-suite-id]').forEach((card) => {
        const audioItem = window.CORPORATE_AUDIO_DATA.suites[card.dataset.suiteId];
        const slot = card.querySelector('.suite-audio-slot');
        if (audioItem && slot) {
          window.CORP_AUDIO.mount(slot, audioItem, { compact: true, hoverZoneEl: card });
        }
      });
    }
  }

  function renderUpcoming() {
    const el = document.getElementById('upcoming-grid');
    if (!el || !HUB.upcoming) return;
    el.innerHTML = HUB.upcoming
      .map(
        (u) => `
        <div class="upcoming-card" data-up-id="${u.id}" tabindex="0">
          <span class="chip" style="align-self:flex-start;">${u.code}</span>
          <h3 style="font-size:0.95rem;">${u.name}</h3>
          <p class="text-muted" style="font-size:0.82rem;">${u.desc}</p>
          <div class="up-audio-slot"></div>
        </div>`
      )
      .join('');

    if (window.CORP_AUDIO && window.CORPORATE_AUDIO_DATA && window.CORPORATE_AUDIO_DATA.upcoming) {
      el.querySelectorAll('.upcoming-card[data-up-id]').forEach((card) => {
        const audioItem = window.CORPORATE_AUDIO_DATA.upcoming[card.dataset.upId];
        const slot = card.querySelector('.up-audio-slot');
        if (audioItem && slot) {
          window.CORP_AUDIO.mount(slot, audioItem, { compact: true, hoverZoneEl: card });
        }
      });
    }
  }

  if (window.CORP_AUDIO && window.CORPORATE_AUDIO_DATA && window.CORPORATE_AUDIO_DATA.hero) {
    window.CORP_AUDIO.mount(
      document.getElementById('hero-audio-slot'),
      window.CORPORATE_AUDIO_DATA.hero,
      { compact: false }
    );
  }
  if (window.CORP_AUDIO && window.CORPORATE_AUDIO_DATA && window.CORPORATE_AUDIO_DATA.metrics) {
    document.querySelectorAll('.metric-box[data-metric-audio]').forEach((box) => {
      const item = window.CORPORATE_AUDIO_DATA.metrics[box.dataset.metricAudio];
      const slot = box.querySelector('.metric-audio-slot');
      if (item && slot) {
        window.CORP_AUDIO.mount(slot, item, { compact: true, hoverZoneEl: box });
      }
    });
  }

  document.getElementById('hub-search')?.addEventListener('input', renderSuites);
  document.getElementById('metric-suites').textContent = String(HUB.suites.length);

  // Triaje Ejecutivo 30s ("¿Por dónde empiezo?")
  function updateTriage() {
    const out = document.getElementById('triage-output');
    if (!out) return;
    const role = document.getElementById('triage-role')?.value || 'dir';
    const goal = document.getElementById('triage-goal')?.value || 'roi';

    const routes = {
      roi: {
        first: { name: 'ROI-AI', url: 'https://roi-ai.fenix.ninja/', why: 'Modela tu retorno a 36 meses, el coste real por tarea y lanza tu primer Sprint IA de 5 días.' },
        next: ['QualityOps 2026 (blindar CI/CD)', 'Europa EU AI Act (clasificación legal)']
      },
      qual: {
        first: { name: 'QualityOps 2026', url: 'https://qualityops.fenix.ninja/', why: 'Calcula el coste anual de falsos positivos y defectos, fija tu matriz RACI y activa Quality Gates.' },
        next: ['ROI-AI (traducir calidad a ahorro financiero)', 'Europa EU AI Act (trazas y Art. 14)']
      },
      rag: {
        first: { name: 'Streaming RAG & Datos Vivos', url: 'https://rag.fenix.ninja/', why: 'Diseña ingesta sin embeddings zombis, búsqueda híbrida RRF y permisos ACL en pre-filtro.' },
        next: ['QualityOps 2026 (evaluación y CI/CD)', 'ROI-AI (FinOps y latencia vs. coste)']
      },
      eu: {
        first: { name: 'Europa · EU AI Act', url: 'https://europa.fenix.ninja/herramientas', why: 'Clasifica tu nivel de riesgo y rol RIA en minutos, revisa los 12 checklists AESIA y conecta eu-ai-act-mcp.' },
        next: ['QualityOps 2026 (auditoría técnica y OWASP)', 'ROI-AI (business case y FinOps)']
      }
    };
    const rec = routes[goal] || routes.roi;
    const roleNote = role === 'dir' ? 'Enfoque Comité de Dirección' : role === 'cto' ? 'Enfoque Ingeniería & Seguridad' : 'Enfoque Legal & DPO';

    out.innerHTML = `
      <div class="triage-main">
        <span class="chip chip-accent">${roleNote}</span>
        <div style="font-weight:700;font-size:0.92rem;margin-top:0.35rem;">1º Empieza por <span class="text-accent">${rec.first.name}</span></div>
        <p class="text-muted" style="font-size:0.8rem;margin-top:0.25rem;">${rec.first.why}</p>
        <div class="mono" style="font-size:0.7rem;color:var(--text-subtle);margin-top:0.45rem;">Ruta sugerida después: ${rec.next.join(' → ')}</div>
      </div>
      <a href="${rec.first.url}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">Ir a ${rec.first.name} ↗</a>
    `;
  }
  document.getElementById('triage-role')?.addEventListener('change', updateTriage);
  document.getElementById('triage-goal')?.addEventListener('change', updateTriage);
  updateTriage();

  if (window.CORP_AUDIO && window.CORPORATE_AUDIO_DATA && window.CORPORATE_AUDIO_DATA.manifesto) {
    window.CORP_AUDIO.mount(
      document.getElementById('manifesto-audio-slot'),
      window.CORPORATE_AUDIO_DATA.manifesto,
      { compact: false }
    );
  }

  if (window.CORP_AUDIO && window.CORPORATE_AUDIO_DATA && window.CORPORATE_AUDIO_DATA.frontierMap) {
    window.CORP_AUDIO.mount(
      document.getElementById('frontier-audio-slot'),
      window.CORPORATE_AUDIO_DATA.frontierMap,
      { compact: true }
    );
  }

  document.getElementById('copy-frontier-btn')?.addEventListener('click', (e) => {
    const summary = [
      'Frontier Firm 2026 — Stack Monolítico (Azure) vs. Arquitectura Modular Abierta (fenix.ninja)',
      '1. Economía & ROI -> roi-ai.fenix.ninja (FinOps 36m + Sprint 5 días)',
      '2. Datos Zero-Copy -> rag.fenix.ninja (ETL / Mirroring / Iceberg-Delta / CDC)',
      '3. Capa Semántica -> rag.fenix.ninja (Constructor YAML / JSON-LD)',
      '4. Operaciones IA -> qualityops.fenix.ninja (Quality Gates, DORA, RACI, OWASP LLM)',
      '5. Gobernanza UE -> europa.fenix.ninja + eu-ai-act-mcp (508 medidas AESIA)',
      '6. Contexto Externo -> geo.fenix.ninja + ai-discovery-mcp (SEO + AEO + GEO, 26 bots)'
    ].join('\n');
    const btn = e.currentTarget;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).then(() => {
        const prev = btn.textContent;
        btn.textContent = '¡Copiado!';
        setTimeout(() => (btn.textContent = prev), 1500);
      });
    }
  });

  document.getElementById('copy-mcp-btn')?.addEventListener('click', (e) => {
    const code = document.getElementById('mcp-snippet')?.textContent || '';
    const btn = e.currentTarget;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        const prev = btn.textContent;
        btn.textContent = '¡Copiado!';
        setTimeout(() => (btn.textContent = prev), 1500);
      });
    }
  });

  renderFilters();
  renderSuites();
  renderUpcoming();
})();
