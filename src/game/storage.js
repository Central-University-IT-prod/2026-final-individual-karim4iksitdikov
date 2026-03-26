/** Управление локальным хранилищем */

const STORAGE_KEY = 'quiz_game_state';

export const storage = {
  saveState(state) {
    try {
      const serialized = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, serialized);
      return true;
    } catch (error) {
      console.error('Error saving game state:', error);
      return false;
    }
  },

  loadState() {
    try {
      const serialized = localStorage.getItem(STORAGE_KEY);
      if (serialized === null) {
        return null;
      }
      return JSON.parse(serialized);
    } catch (error) {
      console.error('Error loading game state:', error);
      return null;
    }
  },

  clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('Error clearing game state:', error);
      return false;
    }
  },

  hasState() {
    return localStorage.getItem(STORAGE_KEY) !== null;
  }
};
