/** Обработчики событий выбора профилей */

import { profileManager } from '../../game/profiles/index.js';
import { showAlert, showConfirm } from '../modal.js';
import { i18n } from '../../utils/i18n/index.js';
import { createProfileCard } from './rendering.js';
import { showCreateProfileModal, showCustomizationModal } from './modals.js';

let selectedProfileIds = [];

export function setupProfileSelectHandlers(onProfilesSelected) {
  const profileList = document.getElementById('profileList');
  const selectedContainer = document.getElementById('selectedProfiles');
  const startBtn = document.getElementById('startGameBtn');
  const createBtn = document.getElementById('createProfileBtn');
  
  profileList.addEventListener('click', (e) => {
    const card = e.target.closest('.profile-card');
    if (!card) return;
    
    const profileId = card.dataset.profileId;
    
    if (e.target.closest('.profile-edit-btn')) {
      showCustomizationModal(profileId);
      return;
    }
    
    if (e.target.closest('.profile-delete-btn')) {
      deleteProfile(profileId);
      return;
    }
    
    if (selectedProfileIds.includes(profileId)) {
      selectedProfileIds = selectedProfileIds.filter(id => id !== profileId);
    } else {
      if (selectedProfileIds.length >= 5) {
        showAlert(i18n.t('maxPlayersAlert'), { title: i18n.t('maxPlayersTitle') });
        return;
      }
      selectedProfileIds.push(profileId);
    }
    
    updateProfileDisplay();
  });

  selectedContainer.addEventListener('click', (e) => {
    const card = e.target.closest('.profile-card');
    if (!card) return;
    
    const profileId = card.dataset.profileId;
    
    selectedProfileIds = selectedProfileIds.filter(id => id !== profileId);
    updateProfileDisplay();
  });
  
  createBtn.addEventListener('click', () => {
    showCreateProfileModal();
  });
  
  const emptyStateBtn = document.getElementById('createFirstProfile');
  if (emptyStateBtn) {
    emptyStateBtn.addEventListener('click', () => {
      showCreateProfileModal();
    });
  }
  
  startBtn.addEventListener('click', () => {
    if (selectedProfileIds.length < 2) {
      alert('Выберите минимум двух игроков!');
      return;
    }
    
    const profiles = selectedProfileIds.map(id => profileManager.getProfile(id));
    onProfilesSelected(profiles);
  });
  
  function updateProfileDisplay() {
    const profiles = profileManager.getAllProfiles();
    
    profileList.innerHTML = profiles
      .filter(p => !selectedProfileIds.includes(p.id))
      .map(p => createProfileCard(p, false))
      .join('') || '<p class="no-profiles">Все профили выбраны</p>';
    
    selectedContainer.innerHTML = selectedProfileIds.length > 0
      ? `
        <h3>Выбранные игроки (${selectedProfileIds.length}/5)</h3>
        <div class="selected-profile-list">
          ${selectedProfileIds.map(id => createProfileCard(profileManager.getProfile(id), true)).join('')}
        </div>
      `
      : '<p class="no-selection">Выберите игроков из списка ниже</p>';
    
    startBtn.disabled = selectedProfileIds.length < 2;
  }
  
  async function deleteProfile(profileId) {
    const profile = profileManager.getProfile(profileId);
    const confirmed = await showConfirm(
      i18n.t('deleteProfile').replace('{0}', profile.name),
      {
        title: i18n.t('deleteProfileTitle'),
        confirmText: i18n.t('delete'),
        isDanger: true
      }
    );
    
    if (confirmed) {
      profileManager.deleteProfile(profileId);
      selectedProfileIds = selectedProfileIds.filter(id => id !== profileId);
      updateProfileDisplay();
    }
  }
}

export function resetSelectedProfiles() {
  selectedProfileIds = [];
}
