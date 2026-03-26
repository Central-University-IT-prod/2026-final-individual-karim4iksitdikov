/** Компонент выбора профилей */

import { renderProfileSelectUI } from './rendering.js';
import { setupProfileSelectHandlers, resetSelectedProfiles } from './handlers.js';

export function renderProfileSelect(onProfilesSelected) {
  window.currentProfileSelectCallback = onProfilesSelected;
  
  resetSelectedProfiles();
  
  renderProfileSelectUI();
  
  setupProfileSelectHandlers(onProfilesSelected);
}
