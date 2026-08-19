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

// Prevent browser from restoring middle scroll position on reload
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// Global state
let currentLang = localStorage.getItem('aspire_lang') || 'ua';

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  renderApp();

  // Hide preloader smoothly after render
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
    }
  }, 350);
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
