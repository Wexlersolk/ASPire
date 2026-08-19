/**
 * DOM & Toast Utilities
 */

export function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-message">${message}</div>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-fade-out');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

export function validateContactForm({ name, phone, message }) {
  if (!name || name.trim().length < 2) {
    return { valid: false, error: 'Введіть коректне ім’я' };
  }
  if (!phone || phone.trim().length < 6) {
    return { valid: false, error: 'Введіть коректний номер телефону' };
  }
  if (!message || message.trim().length < 5) {
    return { valid: false, error: 'Введіть текст повідомлення' };
  }
  return { valid: true };
}
