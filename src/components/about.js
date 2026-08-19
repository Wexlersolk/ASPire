/**
 * About Block Component
 */

import communityImg from '../assets/community_farmers.jpg';

export function renderAbout(about) {
  const container = document.getElementById('about-root');
  if (!container) return;

  container.innerHTML = `
    <section class="section-padding" id="about">
      <div class="container about-grid">
        <div>
          <span class="section-badge">${about.badge}</span>
          <h2 class="section-title">${about.title}</h2>
          <p class="section-desc">${about.desc}</p>
          <ul class="about-points">
            ${about.points.map(pt => `
              <li class="about-point-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${pt}</span>
              </li>
            `).join('')}
          </ul>
        </div>
        <div style="border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-md);">
          <img src="${communityImg}" alt="${about.title}" style="width: 100%; height: 380px; object-fit: cover;" />
        </div>
      </div>
    </section>
  `;
}
