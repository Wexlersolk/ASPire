/**
 * Footer Component
 */

import logoImg from '../assets/logo_1.jpg';

export function renderFooter(navLinks, rights) {
  const container = document.getElementById('footer-root');
  if (!container) return;

  container.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div style="display: flex; align-items: center; gap: 1.5rem;">
          <img src="${logoImg}" alt="ASPire Logo" class="footer-logo-img" />
          <span style="color: #9ca3af; font-size: 0.9rem;">${rights}</span>
        </div>
        <ul style="display: flex; gap: 2rem; list-style: none;">
          ${navLinks.map(l => `
            <li><a href="${l.href}" style="color: #d1d5db; text-decoration: none; font-size: 0.95rem;">${l.label}</a></li>
          `).join('')}
        </ul>
      </div>
    </footer>
  `;
}
