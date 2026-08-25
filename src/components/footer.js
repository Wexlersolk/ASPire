/**
 * Authentic NGO Footer Component (East SOS Style)
 */

import logoImg from '../assets/logo2.jpeg';

export function renderFooter(navLinks, footerDict, onNavigate) {
  const container = document.getElementById('footer-root');
  if (!container) return;

  const f = footerDict || {};

  container.innerHTML = `
    <footer class="site-footer-ngo">
      <div class="container">
        <div class="footer-top-grid">
          <div class="footer-col-brand">
            <a href="/" data-path="/" class="footer-logo-link">
              <img src="${logoImg}" alt="ASPire Logo" class="footer-logo-img" />
              <div class="footer-brand-text">
                <span class="footer-brand-title">ГО «ПЛАТФОРМА АГРО РІШЕНЬ»</span>
                <span class="footer-brand-sub">Agro Solutions Platform // ASPire</span>
              </div>
            </a>
            <p class="footer-org-desc">
              ${f.orgDesc || 'Неприбуткова громадська організація, заснована у 2025 році для системної підтримки агровиробників, модернізації державних систем та забезпечення євроінтеграції України.'}
            </p>
          </div>

          <div class="footer-col-nav">
            <h4 class="footer-col-title">${f.navTitle || 'Навігація'}</h4>
            <ul class="footer-nav-list">
              ${navLinks.map(l => `
                <li>
                  <a href="${l.href}" data-path="${l.href}">
                    ${l.label}
                  </a>
                </li>
              `).join('')}
            </ul>
          </div>

          <div class="footer-col-contacts">
            <h4 class="footer-col-title">${f.contactsTitle || 'Контакти'}</h4>
            <div class="footer-contact-item">
              <span class="footer-contact-label">${f.phoneLabel || 'Телефон:'}</span>
              <a href="tel:+380675055627" class="footer-contact-val">+380 67 505 5627, +380 50 5726990</a>
            </div>
            <div class="footer-contact-item">
              <span class="footer-contact-label">Email:</span>
              <a href="mailto:agrosplatform@gmail.com" class="footer-contact-val">agrosplatform@gmail.com</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom-bar">
          <div class="footer-rights">${f.rights || ''}</div>
          <div class="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>
            <span>•</span>
            <a href="https://telegram.org" target="_blank" rel="noopener" aria-label="Telegram">Telegram</a>
            <span>•</span>
            <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  if (onNavigate) {
    container.querySelectorAll('[data-path]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        onNavigate(link.getAttribute('data-path'));
      });
    });
  }
}
