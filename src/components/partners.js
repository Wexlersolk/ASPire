/**
 * Partners Component — East SOS Style
 */

export function renderPartners(lang) {
  const container = document.getElementById('partners-root');
  if (!container) return;

  const t = lang === 'en' ? {
    badge: 'Partnership',
    title: 'Key Partners & Institutional Donors'
  } : {
    badge: 'Партнерство',
    title: 'Ключові партнери та донори'
  };

  const partners = [
    { icon: '🏛️', name: 'Міністерство аграрної політики та продовольства України', role: 'Стратегічний державний партнер' },
    { icon: '🌍', name: 'Фонд «Східна Європа»', role: 'Грантовий партнер' },
    { icon: '🌿', name: 'GlobalGAP Ukraine', role: 'Партнер із сертифікації' },
    { icon: '🇪🇺', name: 'EU Acquis Agri Hub', role: 'Євроінтеграційний партнер' },
    { icon: '🤝', name: 'USAID Agri Relief', role: 'Міжнародний донор' }
  ];

  container.innerHTML = `
    <section class="section-padding" id="partners" style="background: #f6f6f6; border-top: 1px solid #ebebeb;">
      <div class="container">
        <div style="text-align: center; margin-bottom: 48px;">
          <span class="section-label">${t.badge}</span>
          <h2 class="section-title-lg">${t.title}</h2>
        </div>
        <div class="partners-grid">
          ${partners.map(p => `
            <div class="partner-card">
              <div class="partner-icon">${p.icon}</div>
              <div class="partner-name">${p.name}</div>
              <div class="partner-role">${p.role}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
