/**
 * Header Component — East SOS Authentic NGO Style
 * Clean: logo + org name, 4 nav links, no donate button
 */

import logoImg from '../assets/logo1.jpeg';

export function renderHeader(lang, currentPath, onNavigate) {
  const container = document.getElementById('header-root');
  if (!container) return;

  const links = lang === 'en' ? [
    { label: 'About Us', href: '/about' },
    { label: 'Activity Directions', href: '/directions' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contacts', href: '/contacts' }
  ] : [
    { label: 'Про нас', href: '/about' },
    { label: 'Напрями діяльності', href: '/directions' },
    { label: 'Проєкти', href: '/projects' },
    { label: 'Контакти', href: '/contacts' }
  ];

  const normPath = currentPath.toLowerCase().replace(/\/$/, '') || '/';

  container.innerHTML = `
    <header class="site-header">
      <div class="container header-flex">
        <a href="/" class="brand-logo-link" data-path="/">
          <img src="${logoImg}" alt="ГО «Платформа агро рішень»" class="brand-logo-img" />
          <div class="brand-text-block">
            <span class="brand-name">Платформа Агро Рішень</span>
            <span class="brand-sub">Громадська Організація // ASPire</span>
          </div>
        </a>

        <nav class="main-nav">
          <ul class="nav-list">
            ${links.map(l => `
              <li>
                <a href="${l.href}"
                   class="nav-link-item${normPath === l.href ? ' active' : ''}"
                   data-path="${l.href}">
                  ${l.label}
                </a>
              </li>
            `).join('')}
          </ul>
        </nav>

        <button class="burger" id="burger-btn" aria-label="Меню">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `;

  container.querySelectorAll('[data-path]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      onNavigate(link.getAttribute('data-path'));
    });
  });
}
