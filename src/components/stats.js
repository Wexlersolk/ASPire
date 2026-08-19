/**
 * Stats Strip Component
 */

export function renderStats(stats) {
  const container = document.getElementById('stats-root');
  if (!container) return;

  container.innerHTML = `
    <section class="stats-strip">
      <div class="container stats-grid">
        ${stats.map(s => `
          <div>
            <div class="stat-value">${s.value}</div>
            <div class="stat-label">${s.label}</div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
