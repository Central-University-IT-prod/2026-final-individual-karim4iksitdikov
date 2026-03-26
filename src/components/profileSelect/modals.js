/** Модальные окна выбора профилей */

import { profileManager } from '../../game/profiles/index.js';

export function showCreateProfileModal() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content profile-create-modal">
      <h2>Создать профиль</h2>
      <div class="input-group">
        <label>Имя игрока</label>
        <input type="text" id="newProfileName" placeholder="Введите имя" maxlength="20" />
      </div>
      <div class="modal-actions">
        <button class="btn btn-secondary" id="cancelCreate">Отмена</button>
        <button class="btn btn-primary" id="confirmCreate">Создать</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  const nameInput = modal.querySelector('#newProfileName');
  nameInput.focus();
  
  modal.querySelector('#cancelCreate').addEventListener('click', () => {
    modal.remove();
  });
  
  modal.querySelector('#confirmCreate').addEventListener('click', async () => {
    const name = nameInput.value.trim();
    if (!name) {
      alert('Введите имя!');
      return;
    }
    
    const profile = profileManager.createProfile(name);
    modal.remove();
    
    const { renderProfileSelect } = await import('./index.js');
    renderProfileSelect(window.currentProfileSelectCallback);
  });
  
  nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      modal.querySelector('#confirmCreate').click();
    }
  });
}

export async function showCustomizationModal(profileId) {
  const { renderCustomization } = await import('../customization/index.js');
  
  renderCustomization(profileId, async () => {
    const { renderProfileSelect } = await import('./index.js');
    renderProfileSelect(window.currentProfileSelectCallback);
  });
}
