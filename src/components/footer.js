/**
 * Authentic NGO Footer Component (East SOS Style)
 */

import logoImg from '../assets/logo_1.jpg';

export function renderFooter(navLinks, rights, onNavigate) {
  const container = document.getElementById('footer-root');
  if (!container) return;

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
              Неприбуткова громадська організація, заснована у 2025 році для системної підтримки агровиробників, модернізації державних систем та забезпечення євроінтеграції України.
            </p>
            <div class="footer-edrpou-tag">
              <strong>Код ЄДРПОУ:</strong> 45892104
            </div>
          </div>

          <div class="footer-col-nav">
            <h4 class="footer-col-title">Навігація</h4>
            <ul class="footer-nav-list">
              ${navLinks.map(l => `
                <li>
                  <a href="${l.href}" data-path="${l.href}">
                    ${l.label}
                  </a>
                </li>
              `).join('')}
              <li><a href="/about" data-path="/about">Звітність та Аудит</a></li>
            </ul>
          </div>

          <div class="footer-col-contacts">
            <h4 class="footer-col-title">Контакти та Гаряча лінія</h4>
            <div class="footer-contact-item">
              <span class="footer-contact-label">Гаряча лінія:</span>
              <a href="tel:+380445550199" class="footer-contact-val">+380 (44) 555-01-99</a>
            </div>
            <div class="footer-contact-item">
              <span class="footer-contact-label">Мобільний:</span>
              <a href="tel:+380997104872" class="footer-contact-val">+380 (99) 710-48-72</a>
            </div>
            <div class="footer-contact-item">
              <span class="footer-contact-label">Email:</span>
              <a href="mailto:info@aspire-foundation.org" class="footer-contact-val">info@aspire-foundation.org</a>
            </div>
            <div class="footer-contact-item">
              <span class="footer-contact-label">Адреса офісу:</span>
              <span class="footer-contact-val">м. Київ, вул. Аграрна 14</span>
            </div>
          </div>
        </div>

        <div class="footer-bottom-bar">
          <div class="footer-rights">${rights}</div>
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
