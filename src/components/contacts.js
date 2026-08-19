/**
 * Contacts Component
 */

import { validateContactForm, showToast } from '../utils/dom.js';

export function renderContacts(contacts) {
  const container = document.getElementById('contacts-root');
  if (!container) return;

  const c = contacts;

  container.innerHTML = `
    <section class="section-padding" id="contacts" style="background: var(--color-bg-light);">
      <div class="container">
        <div class="contacts-box">
          <div class="contacts-grid">
            <div>
              <span class="section-badge">${c.badge}</span>
              <h2 class="section-title">${c.title}</h2>
              <p style="color: var(--color-charcoal-gray); margin-bottom: 2rem;">${c.desc}</p>

              <div class="contact-info-group">
                <div class="contact-info-label">${c.phoneLabel}</div>
                <div class="contact-info-val">${c.phoneVal}</div>
              </div>
              <div class="contact-info-group">
                <div class="contact-info-label">${c.emailLabel}</div>
                <div class="contact-info-val">${c.emailVal}</div>
              </div>
              <div class="contact-info-group">
                <div class="contact-info-label">${c.addressLabel}</div>
                <div class="contact-info-val">${c.addressVal}</div>
              </div>
            </div>

            <div>
              <form id="contact-form">
                <div class="form-group">
                  <label for="contact-name" class="form-label">${c.formNameLabel}</label>
                  <input type="text" id="contact-name" class="form-input" placeholder="${c.formNamePlaceholder}" required />
                </div>
                <div class="form-group">
                  <label for="contact-phone" class="form-label">${c.formPhoneLabel}</label>
                  <input type="tel" id="contact-phone" class="form-input" placeholder="${c.formPhonePlaceholder}" required />
                </div>
                <div class="form-group">
                  <label for="contact-msg" class="form-label">${c.formMsgLabel}</label>
                  <textarea id="contact-msg" class="form-textarea" rows="4" placeholder="${c.formMsgPlaceholder}" required></textarea>
                </div>
                <button type="submit" class="btn btn-forest" style="width: 100%;">${c.btnSubmit}</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const form = container.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = container.querySelector('#contact-name').value;
      const phone = container.querySelector('#contact-phone').value;
      const message = container.querySelector('#contact-msg').value;

      const val = validateContactForm({ name, phone, message });
      if (!val.valid) {
        showToast(val.error, 'error');
        return;
      }

      showToast(`Thank you / Дякуємо, ${name}! Your inquiry was received.`, 'success');
      form.reset();
    });
  }
}
