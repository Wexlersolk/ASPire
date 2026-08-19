/**
 * Activity Directions Component
 */

export function renderDirections(directions) {
  const container = document.getElementById('directions-root');
  if (!container) return;

  const icons = {
    seedling: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22v-9"/><path d="M12 13C7.5 13 4 9.5 4 5c4.5 0 8 3.5 8 8Z"/><path d="M12 13c4.5 0 8-3.5 8-8-4.5 0-8 3.5-8 8Z"/></svg>`,
    droplet: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    coins: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="8" r="6"/><path d="M18 12a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"/></svg>`,
    shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
  };

  container.innerHTML = `
    <section class="section-padding" id="directions" style="background: var(--color-bg-light);">
      <div class="container">
        <div class="section-header">
          <span class="section-badge">${directions.badge}</span>
          <h2 class="section-title">${directions.title}</h2>
          <p class="section-desc">${directions.desc}</p>
        </div>

        <div class="directions-grid">
          ${directions.items.map(item => `
            <div class="direction-card">
              <div class="direction-icon-wrap">${icons[item.icon] || icons.seedling}</div>
              <h3 class="direction-title">${item.title}</h3>
              <p class="direction-desc">${item.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
