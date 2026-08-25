/**
 * Contacts Component (Home preview & Dedicated Page view)
 */

export function renderContacts(contacts, isPage = false) {
  const container = document.getElementById('contacts-root');
  if (!container) return;

  const c = contacts;

  if (isPage) {
    container.innerHTML = `
      <div class="page-banner">
        <div class="container">
          <span class="page-banner-badge">${c.badge}</span>
          <h1 class="page-banner-title">${c.title}</h1>
          <p class="page-banner-desc">${c.desc}</p>
        </div>
      </div>

      <section class="section-padding" id="contacts">
        <div class="container" style="max-width: 800px; margin: 0 auto;">
          <div class="contact-info-block" style="text-align: center;">
            <div style="margin-bottom: 40px;">
              <h2 class="section-title-lg">Наші реквізити та адреса</h2>
              <p class="section-desc" style="margin: 0 auto;">
                Зв'яжіться з нашими експертами для консультацій щодо євроінтеграції, впровадження реформ або міжнародного партнерства.
              </p>
            </div>

            <div class="contact-info-item" style="margin-bottom: 24px;">
              <div class="contact-info-label">${c.phoneLabel}</div>
              <div class="contact-info-val">
                ${c.phoneVal.split(',').map(p => `<a href="tel:${p.replace(/[^0-9+]/g, '')}">${p.trim()}</a>`).join(', ')}
              </div>
            </div>
            <div class="contact-info-item" style="margin-bottom: 24px;">
              <div class="contact-info-label">${c.emailLabel}</div>
              <div class="contact-info-val"><a href="mailto:${c.emailVal}">${c.emailVal}</a></div>
            </div>
            <div class="contact-info-item">
              <div class="contact-info-label">${c.addressLabel}</div>
              <div class="contact-info-val">${c.addressVal}</div>
            </div>
          </div>
        </div>
      </section>
    `;
  } else {
    container.innerHTML = `
      <section class="section-padding" id="contacts" style="background: #fff; border-top: 1px solid #ebebeb;">
        <div class="container" style="max-width: 800px; margin: 0 auto;">
          <div class="contact-info-block" style="text-align: center;">
            <div style="margin-bottom: 40px;">
              <span class="section-label">${c.badge}</span>
              <h2 class="section-title-lg">${c.title}</h2>
              <p class="section-desc" style="margin: 0 auto;">${c.desc}</p>
            </div>

            <div class="contact-info-item" style="margin-bottom: 24px;">
              <div class="contact-info-label">${c.phoneLabel}</div>
              <div class="contact-info-val">
                ${c.phoneVal.split(',').map(p => `<a href="tel:${p.replace(/[^0-9+]/g, '')}">${p.trim()}</a>`).join(', ')}
              </div>
            </div>
            <div class="contact-info-item" style="margin-bottom: 24px;">
              <div class="contact-info-label">${c.emailLabel}</div>
              <div class="contact-info-val"><a href="mailto:${c.emailVal}">${c.emailVal}</a></div>
            </div>
            <div class="contact-info-item">
              <div class="contact-info-label">${c.addressLabel}</div>
              <div class="contact-info-val">${c.addressVal}</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}
