/**
 * About Component — East SOS Authentic NGO layout
 */

import communityImg from '../assets/community_farmers.jpg';

export function renderAbout(about, isPage = false, onNavigate) {
  const container = document.getElementById('about-root');
  if (!container) return;

  if (isPage) {
    container.innerHTML = `
      <div class="page-banner">
        <div class="container">
          <span class="page-banner-badge">${about.badge}</span>
          <h1 class="page-banner-title">${about.title}</h1>
          <p class="page-banner-desc">${about.desc}</p>
        </div>
      </div>

      <section class="section-padding" id="about">
        <div class="container">
          <div class="about-grid" style="margin-bottom: 80px;">
            <div>
              <span class="section-label">Хто ми</span>
              <h2 class="section-title-lg">Стратегічний партнер агросектору</h2>
              <p class="section-desc" style="margin-bottom: 8px;">
                Наш фундамент — багаторічний досвід реалізації масштабних агропроєктів. Ми не починаємо з нуля: ми — команда експертів із налагодженою інфраструктурою та прямою співпрацею з державними інституціями.
              </p>
              <ul class="about-points">
                ${about.points.map(pt => `
                  <li class="about-point-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>${pt}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
            <div class="about-img-wrap">
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200" alt="${about.title}" style="border-radius: 20px; object-fit: cover; height: 100%;" />
            </div>
          </div>

          ${about.advantages ? `
            <div style="margin-bottom: 80px;">
              <span class="section-label">Наші переваги</span>
              <h2 class="section-title-lg" style="margin-bottom: 32px;">${about.advantagesTitle || 'Чому обирають нас?'}</h2>
              <div class="advantages-grid">
                ${about.advantages.map(adv => `
                  <div class="advantage-card">
                    <div class="advantage-card-title">→ ${adv.title}</div>
                    <div class="advantage-card-desc">${adv.desc}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${about.competencies ? `
            <div>
              <span class="section-label">Компетенції</span>
              <h2 class="section-title-lg" style="margin-bottom: 32px;">${about.competenciesTitle || 'Ключові компетенції'}</h2>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;">
                ${about.competencies.map((comp, idx) => `
                  <div style="background: #f6f6f6; padding: 24px 28px; border-radius: 16px;">
                    <div style="font-weight: 800; color: #21523E; font-size: 24px; line-height: 1; margin-bottom: 12px;">0${idx + 1}</div>
                    <div style="color: #0a0a0a; font-weight: 600; font-size: 15px; line-height: 1.4;">${comp}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  } else {
    container.innerHTML = `
      <section class="section-padding" id="about" style="border-top: 1px solid #ebebeb;">
        <div class="container">
          <div class="about-grid">
            <div>
              <span class="section-label">${about.badge}</span>
              <h2 class="section-title-lg">${about.title}</h2>
              <p class="section-desc">${about.desc}</p>
              <ul class="about-points">
                ${about.points.map(pt => `
                  <li class="about-point-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>${pt}</span>
                  </li>
                `).join('')}
              </ul>
              <div class="about-btn-wrap">
                <a href="/about" class="btn btn-primary" data-path="/about">Дізнатися більше</a>
              </div>
            </div>
            <div class="about-img-wrap">
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200" alt="${about.title}" style="border-radius: 20px; object-fit: cover; height: 100%;" />
            </div>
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
