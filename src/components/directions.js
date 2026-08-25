/**
 * Activity Directions Component — East SOS Style
 */

export function renderDirections(directions, isPage = false, onNavigate) {
  const container = document.getElementById('directions-root');
  if (!container) return;

  const icons = {
    seedling: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22v-9"/><path d="M12 13C7.5 13 4 9.5 4 5c4.5 0 8 3.5 8 8Z"/><path d="M12 13c4.5 0 8-3.5 8-8-4.5 0-8 3.5-8 8Z"/></svg>`,
    droplet: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    coins: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6"/><path d="M18 12a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"/></svg>`,
    shield: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
  };

  if (isPage) {
    container.innerHTML = `
      <div class="page-banner">
        <div class="container">
          <span class="page-banner-badge">${directions.badge}</span>
          <h1 class="page-banner-title">${directions.title}</h1>
          <p class="page-banner-desc">${directions.desc}</p>
        </div>
      </div>
      <section class="section-padding" id="directions">
        <div class="container">
          <div class="directions-grid">
            ${directions.items.map(item => `
              <div class="direction-card">
                <div class="direction-icon-wrap">${icons[item.icon] || icons.seedling}</div>
                <h2 class="direction-title">${item.title}</h2>
                <p class="direction-desc">${item.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  } else {
    container.innerHTML = `
      <section class="section-padding" id="directions" style="background: #fff; border-top: 1px solid #ebebeb;">
        <div class="container">
          <span class="section-label">${directions.badge}</span>
          <h2 class="section-title-lg">${directions.title}</h2>
          <p class="section-desc" style="max-width: 660px;">${directions.desc}</p>

          <div class="directions-grid">
            ${directions.items.map(item => `
              <div class="direction-card">
                <div class="direction-icon-wrap">${icons[item.icon] || icons.seedling}</div>
                <h3 class="direction-title">${item.title}</h3>
                <p class="direction-desc">${item.desc}</p>
              </div>
            `).join('')}
          </div>

          <div class="directions-btn-wrap">
            <a href="/directions" class="btn btn-secondary" data-path="/directions">${directions.btnAll || 'Переглянути всі напрями'}</a>
          </div>
        </div>
      </section>
    `;

    if (onNavigate) {
      container.querySelectorAll('[data-path]').forEach(link => {
        link.addEventListener('click', e => {
          e.preventDefault();
          onNavigate(link.getAttribute('data-path'));
        });
      });
    }
  }
}
