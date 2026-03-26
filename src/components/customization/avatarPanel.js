/** Панель выбора аватара */

import { DEFAULT_AVATARS, SHOP_AVATARS } from '../../game/profiles/index.js';

export function createAvatarPanel(profile) {
  const ownedAvatars = profile.ownedItems.avatars || [];
  const currentAvatarId = profile.avatar?.id;
  
  return `
    <div class="avatar-section">
      <h4>Базовые аватары</h4>
      <div class="avatar-grid">
        ${DEFAULT_AVATARS.map(avatar => `
          <button class="avatar-item ${currentAvatarId === avatar.id ? 'selected' : ''}" 
                  data-avatar-id="${avatar.id}"
                  data-avatar-type="default">
            <div class="avatar-display">${avatar.emoji}</div>
            <span>${avatar.name}</span>
          </button>
        `).join('')}
      </div>
    </div>
    
    <div class="avatar-section">
      <h4>Премиум аватары</h4>
      <div class="avatar-grid">
        ${SHOP_AVATARS.map(avatar => {
          const owned = ownedAvatars.includes(avatar.id);
          const selected = currentAvatarId === avatar.id;
          return `
            <button class="avatar-item shop-item ${owned ? '' : 'locked'} ${selected ? 'selected' : ''}" 
                    data-avatar-id="${avatar.id}"
                    data-avatar-type="premium"
                    data-price="${avatar.price}"
                    ${!owned ? 'data-shop-item="true"' : ''}>
              <div class="avatar-display">${avatar.emoji}</div>
              <span>${avatar.name}</span>
              ${!owned ? `<div class="item-price">🪙 ${avatar.price}</div>` : ''}
              ${owned && !selected ? '<div class="item-owned">✓</div>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>
    
    <div class="avatar-section">
      <h4>Своё изображение</h4>
      <div class="custom-avatar-upload">
        <input type="file" id="avatarUpload" accept="image/*" style="display: none;" />
        <button class="btn btn-secondary" id="uploadAvatarBtn">
          📤 Загрузить изображение
        </button>
        ${profile.customAvatar ? `
          <button class="btn btn-secondary" id="removeCustomAvatar">
            🗑️ Удалить изображение
          </button>
        ` : ''}
      </div>
    </div>
  `;
}
