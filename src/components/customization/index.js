/** Компонент кастомизации персонажа и магазина */

import { profileManager } from '../../game/profiles/index.js';
import { createPreviewCard } from './preview.js';
import { createAvatarPanel } from './avatarPanel.js';
import { createFramePanel } from './framePanel.js';
import { createAccessoryPanel } from './accessoryPanel.js';
import { createBackgroundPanel } from './backgroundPanel.js';
import { setupCustomizationHandlers } from './handlers.js';

export function renderCustomization(profileId, onClose) {
  const profile = profileManager.getProfile(profileId);
  if (!profile) return;
  
  const modal = document.createElement('div');
  modal.className = 'modal-overlay customization-modal';
  modal.innerHTML = `
    <div class="modal-content customization-content">
      <div class="customization-header">
        <h2>Настройка персонажа: ${profile.name}</h2>
        <div class="profile-coins">
          🪙 <span id="profileCoins">${profile.coins}</span>
        </div>
        <button class="icon-btn close-modal" id="closeCustomization">✖</button>
      </div>
      
      <div class="customization-body">
        <div class="customization-preview">
          <h3>Предпросмотр</h3>
          <div class="preview-card" id="previewCard">
            ${createPreviewCard(profile)}
          </div>
        </div>
        
        <div class="customization-tabs">
          <button class="tab-btn active" data-tab="avatar">Аватар</button>
          <button class="tab-btn" data-tab="frame">Рамка</button>
          <button class="tab-btn" data-tab="accessory">Аксессуары</button>
          <button class="tab-btn" data-tab="background">Фон</button>
        </div>
        
        <div class="customization-panels">
          <div class="customization-panel active" id="panel-avatar">
            ${createAvatarPanel(profile)}
          </div>
          <div class="customization-panel" id="panel-frame">
            ${createFramePanel(profile)}
          </div>
          <div class="customization-panel" id="panel-accessory">
            ${createAccessoryPanel(profile)}
          </div>
          <div class="customization-panel" id="panel-background">
            ${createBackgroundPanel(profile)}
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  setupCustomizationHandlers(modal, profileId, onClose);
}
