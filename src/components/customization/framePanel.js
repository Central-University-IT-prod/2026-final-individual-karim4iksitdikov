/** Панель выбора рамок */

import { SHOP_FRAMES } from '../../game/profiles/index.js';

export function createFramePanel(profile) {
  const ownedFrames = profile.ownedItems.frames || [];
  const currentFrameId = profile.customization.frameId;
  
  return `
    <div class="shop-section">
      <h4>Рамки для аватара</h4>
      <div class="frame-grid">
        <button class="frame-item ${!currentFrameId ? 'selected' : ''}" data-frame-id="none">
          <div class="frame-preview no-frame">
            <div class="frame-avatar">🎮</div>
          </div>
          <span>Без рамки</span>
        </button>
        ${SHOP_FRAMES.map(frame => {
          const owned = ownedFrames.includes(frame.id);
          const selected = currentFrameId === frame.id;
          return `
            <button class="frame-item shop-item ${owned ? '' : 'locked'} ${selected ? 'selected' : ''}" 
                    data-frame-id="${frame.id}"
                    data-price="${frame.price}"
                    ${!owned ? 'data-shop-item="true"' : ''}>
              <div class="frame-preview" style="border: ${frame.style}; ${frame.gradient ? `background: ${frame.gradient}; background-clip: padding-box;` : ''}">
                <div class="frame-avatar">🎮</div>
              </div>
              <span>${frame.name}</span>
              ${!owned ? `<div class="item-price">🪙 ${frame.price}</div>` : ''}
              ${owned && !selected ? '<div class="item-owned">✓</div>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
