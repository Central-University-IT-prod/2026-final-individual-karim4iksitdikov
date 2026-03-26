/** Панель выбора фона карточки */

import { CARD_BACKGROUNDS } from '../../game/profiles/index.js';

export function createBackgroundPanel(profile) {
  const ownedBgs = profile.ownedItems.backgrounds || [];
  const currentBgId = profile.customization.cardBgId;
  
  return `
    <div class="shop-section">
      <h4>Фон карточки игрока</h4>
      <div class="background-grid">
        ${CARD_BACKGROUNDS.map(bg => {
          const owned = ownedBgs.includes(bg.id) || bg.price === 0;
          const selected = currentBgId === bg.id;
          return `
            <button class="background-item shop-item ${owned ? '' : 'locked'} ${selected ? 'selected' : ''}" 
                    data-bg-id="${bg.id}"
                    data-price="${bg.price}"
                    ${!owned && bg.price > 0 ? 'data-shop-item="true"' : ''}>
              <div class="background-preview" style="background: ${bg.color}">
                <div class="bg-label">${bg.name}</div>
              </div>
              ${!owned && bg.price > 0 ? `<div class="item-price">🪙 ${bg.price}</div>` : ''}
              ${owned && !selected ? '<div class="item-owned">✓</div>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
