/** Обработчики выбора элементов кастомизации */

import { profileManager, DEFAULT_AVATARS, SHOP_AVATARS } from '../../game/profiles/index.js';
import { updatePreview, refreshPanel, purchaseItem } from './handlers.js';

export function handleAvatarSelection(e, profileId, modal) {
  const avatarBtn = e.target.closest('[data-avatar-id]');
  if (!avatarBtn) return;
  
  const avatarId = avatarBtn.dataset.avatarId;
  const avatarType = avatarBtn.dataset.avatarType;
  
  if (avatarBtn.dataset.shopItem) {
    purchaseItem(profileId, 'avatars', avatarId, parseInt(avatarBtn.dataset.price), modal);
    return;
  }
  
  const avatar = avatarType === 'default' 
    ? DEFAULT_AVATARS.find(a => a.id === avatarId)
    : SHOP_AVATARS.find(a => a.id === avatarId);
  
  profileManager.setAvatar(profileId, avatar);
  updatePreview(modal, profileId);
  refreshPanel(modal, 'avatar', profileId);
}

export function handleFrameSelection(e, profileId, modal) {
  const frameBtn = e.target.closest('[data-frame-id]');
  if (!frameBtn) return;
  
  const frameId = frameBtn.dataset.frameId;
  
  if (frameBtn.dataset.shopItem) {
    purchaseItem(profileId, 'frames', frameId, parseInt(frameBtn.dataset.price), modal);
    return;
  }
  
  profileManager.updateCustomization(profileId, { 
    frameId: frameId === 'none' ? null : frameId 
  });
  updatePreview(modal, profileId);
  refreshPanel(modal, 'frame', profileId);
}

export function handleAccessorySelection(e, profileId, modal) {
  const accBtn = e.target.closest('[data-accessory-id]');
  if (!accBtn) return;
  
  const accessoryId = accBtn.dataset.accessoryId;
  
  if (accBtn.dataset.shopItem) {
    purchaseItem(profileId, 'accessories', accessoryId, parseInt(accBtn.dataset.price), modal);
    return;
  }
  
  profileManager.updateCustomization(profileId, { 
    accessoryId: accessoryId === 'none' ? null : accessoryId 
  });
  updatePreview(modal, profileId);
  refreshPanel(modal, 'accessory', profileId);
}

export function handleBackgroundSelection(e, profileId, modal) {
  const bgBtn = e.target.closest('[data-bg-id]');
  if (!bgBtn) return;
  
  const bgId = bgBtn.dataset.bgId;
  
  if (bgBtn.dataset.shopItem) {
    purchaseItem(profileId, 'backgrounds', bgId, parseInt(bgBtn.dataset.price), modal);
    return;
  }
  
  profileManager.updateCustomization(profileId, { cardBgId: bgId });
  updatePreview(modal, profileId);
  refreshPanel(modal, 'background', profileId);
}

export function setupAvatarUpload(modal, profileId) {
  const uploadBtn = modal.querySelector('#uploadAvatarBtn');
  const fileInput = modal.querySelector('#avatarUpload');
  
  if (uploadBtn && fileInput) {
    uploadBtn.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          profileManager.setCustomAvatar(profileId, event.target.result);
          updatePreview(modal, profileId);
          refreshPanel(modal, 'avatar', profileId);
        };
        reader.readAsDataURL(file);
      }
    });
  }
  
  // Удалить пользовательский аватар
  const removeBtn = modal.querySelector('#removeCustomAvatar');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      profileManager.setAvatar(profileId, DEFAULT_AVATARS[0]);
      updatePreview(modal, profileId);
      refreshPanel(modal, 'avatar', profileId);
    });
  }
}
