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

// Global state
let currentLang = localStorage.getItem('aspire_lang') || 'ua';

document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});

function renderApp() {
  const dict = contentData[currentLang] || contentData.ua;

  // 1. Render Header (with logo_1.jpg, strictly 4 nav links, language switcher pill, NO support button)
  renderHeader(currentLang, (newLang) => {
    currentLang = newLang;
    localStorage.setItem('aspire_lang', currentLang);
    renderApp();
  });

  // 2. Render Hero (wide layout, CTA opens support modal)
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
