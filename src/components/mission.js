/**
 * Mission Component — compact, editorial style with image
 */

export function renderMission(missionData) {
  const container = document.getElementById('mission-root');
  if (!container) return;

  const m = missionData;

  container.innerHTML = `
    <section class="mission-section" id="mission">
      <div class="container">
        <div class="mission-inner" style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center;">
          <div class="mission-image-wrap">
            <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=1200" alt="Сучасні агрополя та інноваційне землеробство України" style="width: 100%; border-radius: 20px; object-fit: cover; aspect-ratio: 4/3; box-shadow: 0 12px 32px rgba(0,0,0,0.08);" />
          </div>
          <div class="mission-text-wrap">
            <span class="section-label">${m.badge}</span>
            <h2 class="section-title-lg">${m.title}</h2>
            <blockquote class="mission-quote" style="margin-top: 20px; font-size: 20px; line-height: 1.6; color: #21523E; font-weight: 600; border-left: 4px solid #F7BD3E; padding-left: 18px; margin-bottom: 24px;">${m.primaryText}</blockquote>
            ${m.strategicMethodText ? `
              <div class="strategic-method-block" style="background: #f6f6f6; padding: 24px; border-radius: 16px; border: 1px solid #ebebeb;">
                <h3 style="font-size: 19px; font-weight: 800; color: #0a0a0a; margin-bottom: 8px;">🎯 ${m.strategicMethodTitle || 'Стратегічний метод'}</h3>
                <p style="font-size: 17px; color: #3a3a3a; line-height: 1.6; margin: 0;">${m.strategicMethodText}</p>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </section>
  `;
}
