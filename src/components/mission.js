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
            <blockquote class="mission-quote" style="margin-top: 16px; font-size: 22px; line-height: 1.6; color: #21523E; font-weight: 600; border-left: 4px solid #F7BD3E; padding-left: 20px;">${m.primaryText}</blockquote>
          </div>
        </div>
      </div>
    </section>
  `;
}
