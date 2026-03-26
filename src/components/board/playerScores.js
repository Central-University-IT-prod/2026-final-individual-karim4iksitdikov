/** Отображение счета игроков */

import { i18n } from '../../utils/i18n/index.js';

export function renderPlayerScores(state) {
  const playersHtml = state.players.map(player => {
    let avatarHtml = '';
    if (player.avatar) {
      if (typeof player.avatar === 'string') {
        avatarHtml = `<img src="${player.avatar}" alt="${player.name}" class="player-avatar-img" />`;
      } else if (player.avatar.emoji) {
        avatarHtml = `<div class="player-avatar-emoji">${player.avatar.emoji}</div>`;
      }
    }
    
    const customization = player.customization || {};
    const cardBg = getCardBackground(customization.cardBgId);
    const frameStyle = getFrameStyle(customization.frameId);
    const accessory = getAccessoryEmoji(customization.accessoryId);
    
    return `
      <div class="player-score-card" style="border-left: 4px solid ${player.color}; background: ${cardBg};">
        ${avatarHtml ? `
          <div class="player-avatar-container" style="${frameStyle}">
            ${avatarHtml}
            ${accessory ? `<div class="player-accessory">${accessory}</div>` : ''}
          </div>
        ` : ''}
        <div class="player-info">
          <div class="player-name">${player.name}</div>
          <div class="player-key">${i18n.t('key')}: <kbd>${getKeyDisplay(player.key)}</kbd></div>
          <div class="player-score">${player.score}</div>
        </div>
      </div>
    `;
  }).join('');
  
  return `
    <div class="player-scores">
      ${playersHtml}
    </div>
  `;
}

function getCardBackground(bgId) {
  if (!bgId) return 'var(--color-surface)';
  
  const backgrounds = {
    'bg1': 'var(--color-surface)',
    'bg2': 'rgba(239, 35, 60, 0.15)',
    'bg3': 'rgba(6, 255, 165, 0.15)',
    'bg4': 'rgba(100, 149, 237, 0.15)',
    'bg5': 'rgba(164, 153, 179, 0.25)',
    'bg6': 'rgba(255, 215, 0, 0.2)',
  };
  
  return backgrounds[bgId] || 'var(--color-surface)';
}

function getFrameStyle(frameId) {
  if (!frameId) return '';
  
  const frames = {
    'frame1': 'border: 3px solid gold;',
    'frame2': 'border: 3px solid silver;',
    'frame3': 'border: 3px solid #ff4757;',
    'frame4': 'border: 3px solid #06ffa5;',
    'frame5': 'border: 3px solid transparent; background: linear-gradient(45deg, red, orange, yellow, green, blue, indigo, violet); background-clip: padding-box; padding: 3px;',
  };
  
  return frames[frameId] || '';
}

function getAccessoryEmoji(accessoryId) {
  if (!accessoryId) return '';
  
  const accessories = {
    'acc1': '🎩',
    'acc2': '👓',
    'acc3': '🎀',
    'acc4': '👑',
    'acc5': '🎭',
  };
  
  return accessories[accessoryId] || '';
}

function getKeyDisplay(keyCode) {
  const keyMap = {
    'Digit1': '1',
    'Digit2': '2',
    'Digit3': '3',
    'Digit4': '4',
    'Digit5': '5'
  };
  return keyMap[keyCode] || keyCode;
}
