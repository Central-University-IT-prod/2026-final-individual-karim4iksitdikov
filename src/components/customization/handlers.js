/** Обработчики событий системы кастомизации */

import { profileManager } from '../../game/profiles/index.js';
import { createPreviewCard } from './preview.js';
import { createAvatarPanel } from './avatarPanel.js';
import { createFramePanel } from './framePanel.js';
import { createAccessoryPanel } from './accessoryPanel.js';
import { createBackgroundPanel } from './backgroundPanel.js';
import { showNotification } from './helpers.js';
import { 
  handleAvatarSelection, 
  handleFrameSelection, 
  handleAccessorySelection, 
  handleBackgroundSelection, 
  setupAvatarUpload 
} from './itemSelectors.js';

export function setupCustomizationHandlers(modal, profileId, onClose) {
  const profile = profileManager.getProfile(profileId);
  
  // Кнопка закрытия
  modal.querySelector('#closeCustomization').addEventListener('click', () => {
    modal.remove();
    onClose();
  });
  
  // Переключение вкладок
  modal.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      modal.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      modal.querySelectorAll('.customization-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      modal.querySelector(`#panel-${tab}`).classList.add('active');
    });
  });
  
  // Делегированная обработка событий для всех действий кастомизации
  modal.addEventListener('click', (e) => {
    handleAvatarSelection(e, profileId, modal);
    handleFrameSelection(e, profileId, modal);
    handleAccessorySelection(e, profileId, modal);
    handleBackgroundSelection(e, profileId, modal);
  });
  
  // Загрузка пользовательского аватара
  setupAvatarUpload(modal, profileId);
}

export function purchaseItem(profileId, itemType, itemId, price, modal) {
  const result = profileManager.purchaseItem(profileId, itemType, itemId, price);
  
  if (result.success) {
    const profile = profileManager.getProfile(profileId);
    modal.querySelector('#profileCoins').textContent = profile.coins;
    
    // Обновить текущую панель
    const activeTab = modal.querySelector('.tab-btn.active').dataset.tab;
    refreshPanel(modal, activeTab, profileId);
    updatePreview(modal, profileId);
    
    showNotification('✅ ' + result.message);
  } else {
    showNotification('❌ ' + result.message);
  }
}

export function updatePreview(modal, profileId) {
  const profile = profileManager.getProfile(profileId);
  modal.querySelector('#previewCard').innerHTML = createPreviewCard(profile);
}

export function refreshPanel(modal, panelName, profileId) {
  const profile = profileManager.getProfile(profileId);
  const panel = modal.querySelector(`#panel-${panelName}`);
  
  switch(panelName) {
    case 'avatar':
      panel.innerHTML = createAvatarPanel(profile);
      break;
    case 'frame':
      panel.innerHTML = createFramePanel(profile);
      break;
    case 'accessory':
      panel.innerHTML = createAccessoryPanel(profile);
      break;
    case 'background':
      panel.innerHTML = createBackgroundPanel(profile);
      break;
  }
}
