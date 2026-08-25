/**
 * Hero Component — East SOS Authentic Style
 * Clean photo + left-aligned copy, stats badge overlay
 */

import teamImg from '../assets/community_farmers.jpg';

export function renderHero(dict, onOpenModal, onNavigate) {
  const container = document.getElementById('hero-root');
  if (!container) return;

  const h = dict.hero;

  container.innerHTML = `
    <section class="hero-section-ngo" id="top-hero">
      <div class="container hero-grid-ngo">
        <div class="hero-left-content">
          <div class="hero-badge-strip">
            <span class="pulse-dot-active"></span>
            ${h.badge}
          </div>

          <h1 class="hero-title-ngo">${h.title}</h1>
          <p class="hero-subtitle-ngo">${h.subtitle}</p>

          <div class="hero-actions-group">
            <a href="/contacts" class="btn btn-primary" data-path="/contacts">${h.btnSupport}</a>
            <a href="/about" class="btn btn-secondary" data-path="/about">${h.btnLearnMore}</a>
          </div>
        </div>

        <div class="hero-img-card-wrap">
          <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200" alt="Комбайни та агротехніка на полях України" class="hero-photo-img" style="border-radius: 20px; object-fit: cover; height: 100%;" />
          <div class="hero-photo-badge">
            <div class="hero-badge-val">19 000+</div>
            <div class="hero-badge-txt">Агропідприємств у<br>24 областях України</div>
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
