/**
 * Hero Component
 */

import heroImg from '../assets/hero_farmer_tech.jpg';

export function renderHero(dict, onOpenModal) {
  const container = document.getElementById('hero-root');
  if (!container) return;

  const h = dict.hero;

  container.innerHTML = `
    <section class="hero-section">
      <div class="container hero-grid">
        <div>
          <span class="section-badge">${h.badge}</span>
          <h1 class="hero-title">${h.title}</h1>
          <p class="hero-subtitle">${h.subtitle}</p>
          <div class="hero-actions">
            <button class="btn btn-golden" id="hero-donate-btn">${h.btnSupport}</button>
            <a href="#about" class="btn btn-outline">${h.btnLearnMore}</a>
          </div>
        </div>
        <div class="hero-img-wrap">
          <img src="${heroImg}" alt="${h.title}" />
        </div>
      </div>
    </section>
  `;

  const btn = container.querySelector('#hero-donate-btn');
  if (btn) {
    btn.addEventListener('click', onOpenModal);
  }
}
