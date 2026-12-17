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
        <article class="suite-card">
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
  }

  function renderUpcoming() {
    const el = document.getElementById('upcoming-grid');
    if (!el || !HUB.upcoming) return;
    el.innerHTML = HUB.upcoming
      .map(
        (u) => `
        <div class="upcoming-card">
          <span class="chip" style="align-self:flex-start;">${u.code}</span>
          <h3 style="font-size:0.95rem;">${u.name}</h3>
          <p class="text-muted" style="font-size:0.82rem;">${u.desc}</p>
        </div>`
      )
      .join('');
  }

  document.getElementById('hub-search')?.addEventListener('input', renderSuites);
  document.getElementById('metric-suites').textContent = String(HUB.suites.length);

  renderFilters();
  renderSuites();
  renderUpcoming();
})();
