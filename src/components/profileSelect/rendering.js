/** Рендеринг выбора профилей */

import { profileManager } from '../../game/profiles/index.js';
import { i18n } from '../../utils/i18n/index.js';

export function renderProfileSelectUI() {
  const container = document.getElementById('gameContainer');
  const profiles = profileManager.getAllProfiles();
  
  container.innerHTML = `
    <div class="profile-select-screen">
      <div class="profile-select-header">
        <h2>${i18n.t('selectProfiles')}</h2>
        <p>${i18n.t('selectProfilesDesc')}</p>
      </div>
      
      <div class="selected-profiles" id="selectedProfiles">
        <!-- Selected profiles will appear here -->
      </div>
      
      <div class="profile-list-section">
        <h3>${i18n.t('availableProfiles')}</h3>
        <div class="profile-list" id="profileList">
          ${profiles.length > 0 ? 
            profiles.map(profile => createProfileCard(profile, false)).join('') :
            createEmptyStateCard()
          }
        </div>
      </div>
      
      <div class="profile-actions">
        <button class="btn btn-secondary" id="createProfileBtn">
          ➕ ${i18n.t('createProfile')}
        </button>
        <button class="btn btn-primary" id="startGameBtn" disabled>
          ${i18n.t('startGame')}
        </button>
      </div>
    </div>
  `;
}

export function createEmptyStateCard() {
  return `
    <div class="empty-state-card">
      <div class="empty-state-icon">👤</div>
      <div class="empty-state-content">
        <h4>Нет сохранённых профилей</h4>
        <p>Создайте первый профиль, чтобы начать игру</p>
        <button class="btn btn-primary empty-state-btn" id="createFirstProfile">
          ➕ Создать профиль
        </button>
      </div>
    </div>
  `;
}

export function createProfileCard(profile, isSelected) {
  const avatar = profile.customAvatar || profile.avatar;
  const avatarDisplay = profile.customAvatar 
    ? `<img src="${profile.customAvatar}" alt="${profile.name}" class="profile-avatar-img" />`
    : `<div class="profile-avatar-emoji">${avatar.emoji}</div>`;
  
  const frame = profile.customization.frameId 
    ? profileManager.getProfile(profile.id).ownedItems.frames.includes(profile.customization.frameId)
    : false;
  
  return `
    <div class="profile-card ${isSelected ? 'selected' : ''}" data-profile-id="${profile.id}" ${isSelected ? 'style="cursor: pointer;" title="Нажмите, чтобы убрать из выбранных"' : ''}>
      <div class="profile-card-avatar ${frame ? 'has-frame' : ''}">
        ${avatarDisplay}
        ${profile.customization.accessoryId ? `<div class="profile-accessory">${getAccessoryEmoji(profile.customization.accessoryId)}</div>` : ''}
      </div>
      <div class="profile-card-info">
        <h4>${profile.name}</h4>
        <div class="profile-stats">
          <span>🪙 ${profile.coins}</span>
          <span>🏆 ${profile.stats.gamesWon}/${profile.stats.gamesPlayed}</span>
        </div>
      </div>
      ${isSelected ? `
        <button class="icon-btn profile-remove-btn" title="Убрать из выбранных">✕</button>
      ` : `
        <div class="profile-card-actions">
          <button class="icon-btn profile-edit-btn" data-profile-id="${profile.id}" title="Настроить">⚙️</button>
          <button class="icon-btn profile-delete-btn" data-profile-id="${profile.id}" title="Удалить">🗑️</button>
        </div>
      `}
    </div>
  `;
}

export function getAccessoryEmoji(accessoryId) {
  const accessories = {
    'acc1': '🎩',
    'acc2': '👓',
    'acc3': '🎀',
    'acc4': '👑',
    'acc5': '🎭',
  };
  return accessories[accessoryId] || '';
}
