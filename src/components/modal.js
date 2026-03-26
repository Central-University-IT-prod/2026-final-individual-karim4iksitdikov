/** Утилита модальных окон */

import { i18n } from '../utils/i18n/index.js';

export function showConfirm(message, options = {}) {
  return new Promise((resolve) => {
    const title = options.title || i18n.t('confirmation') || 'Подтверждение';
    const confirmText = options.confirmText || i18n.t('confirm') || 'Да';
    const cancelText = options.cancelText || i18n.t('cancel') || 'Отмена';
    const isDanger = options.isDanger || false;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    
    modal.style.zIndex = '9999';

    modal.innerHTML = `
      <div class="modal-content" style="max-width: 400px;">
        <h2>${title}</h2>
        <p style="color: var(--color-text-primary); font-size: 1.1em; margin-bottom: 20px;">${message}</p>
        <div class="modal-actions">
          <button class="btn btn-secondary" id="modalCancel">${cancelText}</button>
          <button class="btn ${isDanger ? 'btn-danger' : 'btn-primary'}" id="modalConfirm">${confirmText}</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const close = (result) => {
      modal.remove();
      resolve(result);
    };

    const confirmBtn = modal.querySelector('#modalConfirm');
    const cancelBtn = modal.querySelector('#modalCancel');

    confirmBtn.addEventListener('click', () => close(true));
    cancelBtn.addEventListener('click', () => close(false));
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        close(false);
      }
    });

    confirmBtn.focus();
  });
}

export function showAlert(message, options = {}) {
  return new Promise((resolve) => {
    const title = options.title || i18n.t('attention') || 'Внимание';
    const confirmText = options.confirmText || 'OK';

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    
    modal.style.zIndex = '9999';

    modal.innerHTML = `
      <div class="modal-content" style="max-width: 400px;">
        <h2>${title}</h2>
        <p style="color: var(--color-text-primary); font-size: 1.1em; margin-bottom: 20px;">${message}</p>
        <div class="modal-actions" style="justify-content: center;">
          <button class="btn btn-primary" id="modalConfirm">${confirmText}</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const close = () => {
      modal.remove();
      resolve();
    };

    const confirmBtn = modal.querySelector('#modalConfirm');
    confirmBtn.addEventListener('click', close);
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        close();
      }
    });

    confirmBtn.focus();
  });
}
