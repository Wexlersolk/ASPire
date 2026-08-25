/**
 * Mission Component — compact, editorial style
 */

export function renderMission(missionData) {
  const container = document.getElementById('mission-root');
  if (!container) return;

  const m = missionData;

  container.innerHTML = `
    <section class="mission-section" id="mission">
      <div class="container">
        <div class="mission-inner">
          <div>
            <span class="section-label">${m.badge}</span>
            <h2 class="section-title-lg">${m.title}</h2>
            <blockquote class="mission-quote">${m.primaryText}</blockquote>
          </div>
          <div class="mission-variants">
            ${m.variants.map((v, i) => `
              <div class="mission-variant-item">
                <div class="variant-number">Вектор ${i + 2}</div>
                <div class="variant-title">${v.title}</div>
                <div class="variant-text">${v.text}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}
