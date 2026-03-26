/** Система профилей игроков */

import { DEFAULT_AVATARS } from './constants.js';

export { DEFAULT_AVATARS, SHOP_AVATARS, SHOP_FRAMES, SHOP_ACCESSORIES, CARD_BACKGROUNDS } from './constants.js';

class ProfileManager {
  constructor() {
    this.profiles = this.loadProfiles();
  }

  loadProfiles() {
    const stored = localStorage.getItem('quiz_profiles');
    return stored ? JSON.parse(stored) : {};
  }

  saveProfiles() {
    localStorage.setItem('quiz_profiles', JSON.stringify(this.profiles));
  }

  createProfile(name) {
    const id = `profile_${Date.now()}`;
    const profile = {
      id,
      name,
      coins: 0,
      avatar: DEFAULT_AVATARS[0],
      customAvatar: null,
      customization: {
        frameId: null,
        accessoryId: null,
        cardBgId: 'bg1',
      },
      ownedItems: {
        avatars: DEFAULT_AVATARS.map(a => a.id),
        frames: [],
        accessories: [],
        backgrounds: ['bg1'],
      },
      stats: {
        gamesPlayed: 0,
        gamesWon: 0,
        totalPoints: 0,
      },
      createdAt: Date.now(),
    };
    
    this.profiles[id] = profile;
    this.saveProfiles();
    return profile;
  }

  getProfile(id) {
    return this.profiles[id] || null;
  }

  getAllProfiles() {
    return Object.values(this.profiles);
  }

  updateProfile(id, updates) {
    if (this.profiles[id]) {
      this.profiles[id] = { ...this.profiles[id], ...updates };
      this.saveProfiles();
      return this.profiles[id];
    }
    return null;
  }

  deleteProfile(id) {
    if (this.profiles[id]) {
      delete this.profiles[id];
      this.saveProfiles();
      return true;
    }
    return false;
  }

  addCoins(id, amount) {
    if (this.profiles[id]) {
      this.profiles[id].coins += amount;
      this.saveProfiles();
      return this.profiles[id].coins;
    }
    return 0;
  }

  spendCoins(id, amount) {
    if (this.profiles[id] && this.profiles[id].coins >= amount) {
      this.profiles[id].coins -= amount;
      this.saveProfiles();
      return true;
    }
    return false;
  }

  purchaseItem(profileId, itemType, itemId, price) {
    if (!this.profiles[profileId]) return false;
    
    const profile = this.profiles[profileId];
    
    if (profile.ownedItems[itemType]?.includes(itemId)) {
      return { success: false, message: 'Уже куплено' };
    }
    
    if (profile.coins < price) {
      return { success: false, message: 'Недостаточно монет' };
    }
    
    if (!profile.ownedItems[itemType]) {
      profile.ownedItems[itemType] = [];
    }
    profile.ownedItems[itemType].push(itemId);
    profile.coins -= price;
    this.saveProfiles();
    
    return { success: true, message: 'Куплено!' };
  }

  updateStats(id, won, points) {
    if (this.profiles[id]) {
      this.profiles[id].stats.gamesPlayed++;
      if (won) {
        this.profiles[id].stats.gamesWon++;
      }
      this.profiles[id].stats.totalPoints += points;
      this.saveProfiles();
    }
  }

  setAvatar(id, avatar) {
    if (this.profiles[id]) {
      this.profiles[id].avatar = avatar;
      this.profiles[id].customAvatar = null;
      this.saveProfiles();
    }
  }

  setCustomAvatar(id, imageData) {
    if (this.profiles[id]) {
      this.profiles[id].customAvatar = imageData;
      this.profiles[id].avatar = null;
      this.saveProfiles();
    }
  }

  updateCustomization(id, customization) {
    if (this.profiles[id]) {
      this.profiles[id].customization = {
        ...this.profiles[id].customization,
        ...customization,
      };
      this.saveProfiles();
    }
  }
}

export const profileManager = new ProfileManager();
