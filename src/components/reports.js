/**
 * Reports & Transparency Component — East SOS CTA Strip Style
 */

export function renderReports(lang) {
  const container = document.getElementById('reports-root');
  if (!container) return;

  const t = lang === 'en' ? {
    badge: 'Transparency',
    title: 'Financial Reports & Institutional Audit',
    desc: 'We operate under strict financial transparency, anti-corruption standards, and open donor reporting.',
    codeLabel: 'Official Non-Profit Registration (EDRPOU):',
    codeVal: '45892104',
    docsTitle: 'Public Documents & Reports:',
    r1: 'Annual Activity Report 2025 (PDF)',
    r2: 'Financial Audit & Donor Compliance Q2 2026 (PDF)',
    r3: 'Anti-Corruption & Data Protection Policy (PDF)'
  } : {
    badge: 'Прозорість',
    title: 'Фінансова звітність та аудит',
    desc: 'Ми діємо на засадах повної прозорості, антикорупційної політики та регулярного публічного звітування перед громадою і міжнародними партнерами.',
    codeLabel: 'Код неприбутковості (ЄДРПОУ):',
    codeVal: '45892104',
    docsTitle: 'Публічна документація та звітність:',
    r1: 'Річний звіт про діяльність за 2025 рік (PDF)',
    r2: 'Фінансовий аудит та звітність донорам Q2 2026 (PDF)',
    r3: 'Антикорупційна політика та стандарт процедур (PDF)'
  };

  container.innerHTML = `
    <section class="section-padding" id="reports" style="background: #fff; border-top: 1px solid #ebebeb;">
      <div class="container">
        <div class="cta-strip">
          <div class="cta-content">
            <div class="cta-badge">${t.badge}</div>
            <h2 class="cta-title">${t.title}</h2>
            <p class="cta-desc">${t.desc}</p>
            <div class="edrpou-chip">
              <span>${t.codeLabel}</span>
              <strong>${t.codeVal}</strong>
            </div>
          </div>
          <div class="cta-right">
            <h3 class="cta-right-title">${t.docsTitle}</h3>
            <div class="report-dl-list">
              <a href="#" class="report-dl-item" onclick="event.preventDefault()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
                ${t.r1}
              </a>
              <a href="#" class="report-dl-item" onclick="event.preventDefault()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
                ${t.r2}
              </a>
              <a href="#" class="report-dl-item" onclick="event.preventDefault()">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
                ${t.r3}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
