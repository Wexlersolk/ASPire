/**
 * Stats Strip Component
 */

export function renderStats(stats) {
  const container = document.getElementById('stats-root');
  if (!container) return;

  container.innerHTML = `
    <div class="stats-strip">
      <div class="container">
        <div class="stats-grid">
          ${stats.map(s => `
            <div class="stat-item">
              <div class="stat-value">${s.value}</div>
              <div class="stat-label">${s.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
