/** Панель выбора аксессуаров */

import { SHOP_ACCESSORIES } from '../../game/profiles/index.js';

export function createAccessoryPanel(profile) {
  const ownedAccessories = profile.ownedItems.accessories || [];
  const currentAccessoryId = profile.customization.accessoryId;
  
  return `
    <div class="shop-section">
      <h4>Аксессуары</h4>
      <div class="accessory-grid">
        <button class="accessory-item ${!currentAccessoryId ? 'selected' : ''}" data-accessory-id="none">
          <div class="accessory-display">❌</div>
          <span>Без аксессуара</span>
        </button>
        ${SHOP_ACCESSORIES.map(acc => {
          const owned = ownedAccessories.includes(acc.id);
          const selected = currentAccessoryId === acc.id;
          return `
            <button class="accessory-item shop-item ${owned ? '' : 'locked'} ${selected ? 'selected' : ''}" 
                    data-accessory-id="${acc.id}"
                    data-price="${acc.price}"
                    ${!owned ? 'data-shop-item="true"' : ''}>
              <div class="accessory-display">${acc.emoji}</div>
              <span>${acc.name}</span>
              ${!owned ? `<div class="item-price">🪙 ${acc.price}</div>` : ''}
              ${owned && !selected ? '<div class="item-owned">✓</div>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
