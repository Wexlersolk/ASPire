/**
 * Support / Donation Modal Component
 */

import { showToast } from '../utils/dom.js';

export function initDonateModal(modalDict) {
  let modal = document.getElementById('donate-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'donate-modal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  const m = modalDict;

  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close-btn" id="close-modal-btn">✕</button>
      <h3 style="font-size: 1.6rem; margin-bottom: 0.5rem;">${m.title}</h3>
      <p style="color: var(--color-charcoal-gray); margin-bottom: 1.5rem;">${m.desc}</p>

      <div class="form-group">
        <label for="donate-amount" class="form-label">${m.amountLabel}</label>
        <input type="number" id="donate-amount" class="form-input" value="500" />
      </div>
      <div class="form-group">
        <label for="donor-name" class="form-label">${m.nameLabel}</label>
        <input type="text" id="donor-name" class="form-input" placeholder="${m.namePlaceholder}" />
      </div>
      <button class="btn btn-golden" style="width: 100%; margin-top: 1rem;" id="confirm-donate-btn">${m.btnConfirm}</button>
    </div>
  `;

  const closeBtn = modal.querySelector('#close-modal-btn');
  const confirmBtn = modal.querySelector('#confirm-donate-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      const amt = modal.querySelector('#donate-amount').value || 500;
      const name = modal.querySelector('#donor-name').value || 'Anonymous Donor';
      closeModal();
      showToast(`Thank you / Дякуємо ${name}! Support amount of ${amt} received.`, 'success');
    });
  }
}

export function openDonateModal() {
  const modal = document.getElementById('donate-modal');
  if (modal) modal.classList.add('active');
}

export function closeModal() {
  const modal = document.getElementById('donate-modal');
  if (modal) modal.classList.remove('active');
}
