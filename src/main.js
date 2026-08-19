/**
 * ASPire Agro Solutions Platform - Main Application Entrypoint
 * Professional Modular Architecture
 */

import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';

import { contentData } from './data/content.js';
import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderStats } from './components/stats.js';
import { renderAbout } from './components/about.js';
import { renderDirections } from './components/directions.js';
import { renderProjects } from './components/projects.js';
import { renderContacts } from './components/contacts.js';
import { renderFooter } from './components/footer.js';
import { initDonateModal, openDonateModal } from './components/modal.js';

// Force immediate scroll reset to (0,0)
function forceScrollTop() {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

forceScrollTop();

// Global state
let currentLang = localStorage.getItem('aspire_lang') || 'ua';

document.addEventListener('DOMContentLoaded', () => {
  forceScrollTop();
  renderApp();

  // Ensure scroll is forced at top after layout renders
  requestAnimationFrame(() => {
    forceScrollTop();
  });

  // Hide preloader smoothly after render & re-force scroll top
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
    }
    forceScrollTop();
  }, 300);
});

window.addEventListener('load', () => {
  forceScrollTop();
});

function renderApp() {
  const dict = contentData[currentLang] || contentData.ua;

  // 1. Render Header (fixed top, logo_1.jpg, strictly 4 nav links, UA|EN switcher)
  renderHeader(currentLang, (newLang) => {
    currentLang = newLang;
    localStorage.setItem('aspire_lang', currentLang);
    renderApp();
  });

  // 2. Render Hero (East SOS style: introduction left, team image right)
  renderHero(dict, openDonateModal);

  // 3. Render Stats strip
  renderStats(dict.stats);

  // 4. Render About block
  renderAbout(dict.about);

  // 5. Render Directions block
  renderDirections(dict.directions);

  // 6. Render Projects block
  renderProjects(dict.projects);

  // 7. Render Contacts block
  renderContacts(dict.contacts);

  // 8. Render Footer
  renderFooter(dict.nav, dict.footer.rights);

  // 9. Initialize Modal
  initDonateModal(dict.modal);
}
