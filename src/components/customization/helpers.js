/** Вспомогательные функции для системы кастомизации */

import { SHOP_FRAMES, SHOP_ACCESSORIES, CARD_BACKGROUNDS } from '../../game/profiles/index.js';

export function getFrameStyle(frameId, profile) {
  if (!frameId || !profile.ownedItems.frames?.includes(frameId)) {
    return '';
  }
  
  const frame = SHOP_FRAMES.find(f => f.id === frameId);
  if (!frame) return '';
  
  if (frame.gradient) {
    return `border: ${frame.style}; background: ${frame.gradient}; background-clip: padding-box; padding: 3px;`;
  }
  
  return `border: ${frame.style};`;
}

export function getBackgroundColor(bgId) {
  const bg = CARD_BACKGROUNDS.find(b => b.id === bgId);
  return bg ? bg.color : 'var(--color-surface)';
}

export function getAccessoryEmoji(accessoryId) {
  if (!accessoryId) return '';
  
  const accessory = SHOP_ACCESSORIES.find(a => a.id === accessoryId);
  return accessory ? accessory.emoji : '';
}

export function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.classList.add('show');
  }, 10);
  
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}
