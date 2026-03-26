/** Карточка предпросмотра профиля */

import { getFrameStyle, getBackgroundColor, getAccessoryEmoji } from './helpers.js';

export function createPreviewCard(profile) {
  const avatar = profile.customAvatar || profile.avatar;
  const avatarDisplay = profile.customAvatar 
    ? `<img src="${profile.customAvatar}" alt="${profile.name}" class="preview-avatar-img" />`
    : `<div class="preview-avatar-emoji">${avatar?.emoji || '❓'}</div>`;
  
  const frameStyle = getFrameStyle(profile.customization.frameId, profile);
  const bgColor = getBackgroundColor(profile.customization.cardBgId);
  const accessoryEmoji = getAccessoryEmoji(profile.customization.accessoryId);
  
  return `
    <div class="preview-avatar-container" style="${frameStyle}">
      ${avatarDisplay}
      ${accessoryEmoji ? `<div class="preview-accessory">${accessoryEmoji}</div>` : ''}
    </div>
    <div class="preview-info" style="background: ${bgColor}">
      <h4>${profile.name}</h4>
      <p>🪙 ${profile.coins}</p>
    </div>
  `;
}
