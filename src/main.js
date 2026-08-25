/**
 * ASPire Agro Solutions Platform - Main Application Entrypoint
 * Authentic Ukrainian Non-Profit Architecture (East SOS Inspired)
 */

import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';

import { contentData } from './data/content.js';
import { renderTopBar } from './components/topbar.js';
import { renderHeader } from './components/header.js';
import { renderHero } from './components/hero.js';
import { renderMission } from './components/mission.js';
import { renderStats } from './components/stats.js';
import { renderNews } from './components/news.js';
import { renderAbout } from './components/about.js';
import { renderDirections } from './components/directions.js';
import { renderProjects } from './components/projects.js';
import { renderReports } from './components/reports.js';
import { renderPartners } from './components/partners.js';
import { renderContacts } from './components/contacts.js';
import { renderFooter } from './components/footer.js';
import { initDonateModal, openDonateModal } from './components/modal.js';

// Force immediate scroll reset to top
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

function navigateTo(path) {
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
  }
  forceScrollTop();
  renderApp();
}

window.addEventListener('popstate', () => {
  forceScrollTop();
  renderApp();
});

document.addEventListener('DOMContentLoaded', () => {
  forceScrollTop();
  renderApp();

  requestAnimationFrame(() => {
    forceScrollTop();
  });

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
  const currentPath = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';

  // 1. Top Utility Bar (Hotline numbers, social links, quick help)
  renderTopBar(currentLang, (newLang) => {
    currentLang = newLang;
    localStorage.setItem('aspire_lang', currentLang);
    renderApp();
  }, openDonateModal);

  // 2. Main Header with active route state & Donate CTA
  renderHeader(currentLang, currentPath, navigateTo, openDonateModal);

  // Get view containers
  const heroRoot = document.getElementById('hero-root');
  const missionRoot = document.getElementById('mission-root');
  const statsRoot = document.getElementById('stats-root');
  const newsRoot = document.getElementById('news-root');
  const aboutRoot = document.getElementById('about-root');
  const directionsRoot = document.getElementById('directions-root');
  const projectsRoot = document.getElementById('projects-root');
  const reportsRoot = document.getElementById('reports-root');
  const partnersRoot = document.getElementById('partners-root');
  const contactsRoot = document.getElementById('contacts-root');

  if (currentPath === '/about') {
    heroRoot.innerHTML = '';
    missionRoot.innerHTML = '';
    statsRoot.innerHTML = '';
    newsRoot.innerHTML = '';
    directionsRoot.innerHTML = '';
    projectsRoot.innerHTML = '';
    reportsRoot.innerHTML = '';
    partnersRoot.innerHTML = '';
    contactsRoot.innerHTML = '';

    renderAbout(dict.about, true, navigateTo);
  } else if (currentPath === '/directions') {
    heroRoot.innerHTML = '';
    missionRoot.innerHTML = '';
    statsRoot.innerHTML = '';
    newsRoot.innerHTML = '';
    aboutRoot.innerHTML = '';
    projectsRoot.innerHTML = '';
    reportsRoot.innerHTML = '';
    partnersRoot.innerHTML = '';
    contactsRoot.innerHTML = '';

    renderDirections(dict.directions, true, navigateTo);
  } else if (currentPath === '/projects') {
    heroRoot.innerHTML = '';
    missionRoot.innerHTML = '';
    statsRoot.innerHTML = '';
    newsRoot.innerHTML = '';
    aboutRoot.innerHTML = '';
    directionsRoot.innerHTML = '';
    reportsRoot.innerHTML = '';
    partnersRoot.innerHTML = '';
    contactsRoot.innerHTML = '';

    renderProjects(dict.projects, true, navigateTo);
  } else if (currentPath === '/contacts') {
    heroRoot.innerHTML = '';
    missionRoot.innerHTML = '';
    statsRoot.innerHTML = '';
    newsRoot.innerHTML = '';
    aboutRoot.innerHTML = '';
    directionsRoot.innerHTML = '';
    projectsRoot.innerHTML = '';
    reportsRoot.innerHTML = '';
    partnersRoot.innerHTML = '';

    renderContacts(dict.contacts, true);
  } else {
    // MAIN LANDING ROUTE ('/')
    renderHero(dict, openDonateModal, navigateTo);
    renderMission(dict.mission);
    renderStats(dict.stats);
    renderNews(currentLang, navigateTo);
    renderAbout(dict.about, false, navigateTo);
    renderDirections(dict.directions, false, navigateTo);
    renderProjects(dict.projects, false, navigateTo);
    renderReports(currentLang);
    renderPartners(currentLang);
    renderContacts(dict.contacts, false);
  }

  // Render Authentic Footer
  renderFooter(dict.nav, dict.footer.rights, navigateTo);

  // Initialize Modal
  initDonateModal(dict.modal);
}
