/**
 * Header Component
 */

import logoImg from '../assets/logo_1.jpg';

export function renderHeader(lang, onLangChange) {
  const container = document.getElementById('header-root');
  if (!container) return;

  const links = lang === 'en' ? [
    { label: 'About Us', href: '#about' },
    { label: 'Activity Directions', href: '#directions' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contacts', href: '#contacts' }
  ] : [
    { label: 'Про нас', href: '#about' },
    { label: 'Напрями діяльності', href: '#directions' },
    { label: 'Проєкти', href: '#projects' },
    { label: 'Контакти', href: '#contacts' }
  ];

  container.innerHTML = `
    <header class="site-header">
      <div class="container header-flex">
        <a href="#" class="brand-logo-link">
          <img src="${logoImg}" alt="ASPire Agro Solutions Platform" class="brand-logo-img" />
        </a>

        <!-- STRICTLY 4 NAV LINKS -->
        <nav>
          <ul class="nav-list">
            ${links.map(l => `
              <li><a href="${l.href}" class="nav-link-item">${l.label}</a></li>
            `).join('')}
          </ul>
        </nav>

        <!-- LANGUAGE SWITCHER SEGMENTED BUTTON (UA | EN) -->
        <div class="lang-switcher-pill">
          <button class="lang-btn ${lang === 'ua' ? 'active' : ''}" data-lang="ua">UA</button>
          <button class="lang-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
        </div>
      </div>
    </header>
  `;

  // Attach language toggle click events
  container.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang !== lang) {
        onLangChange(selectedLang);
      }
    });
  });
}
