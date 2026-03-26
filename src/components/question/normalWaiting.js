/** Фаза ожидания для обычных вопросов */

import { i18n } from '../../utils/i18n/index.js';
import { soundManager } from '../../utils/soundManager/index.js';
import { getKeyDisplay } from './shared.js';
import { stopTimer } from './questionTimer.js';

let keyboardHandler = null;

export function renderWaitingPhase(state) {
  const availablePlayers = state.players.filter(
    (_, index) => !state.answeredPlayers.includes(index)
  );
  
  return `
    <div class="text-center">
      <p class="text-lg mb-md">${i18n.t('pressKey')}</p>
      <div class="player-keys">
        ${availablePlayers.map(p => `
          <span style="color: ${p.color};">
            ${p.name} (<kbd>${getKeyDisplay(p.key)}</kbd>)
          </span>
        `).join(' • ')}
      </div>
    </div>
  `;
}

export function setupKeyboardHandler(state, callbacks) {
  if (keyboardHandler) {
    document.removeEventListener('keydown', keyboardHandler);
  }
  
  keyboardHandler = (e) => {
    const playerIndex = state.players.findIndex(p => p.key === e.code);
    
    if (playerIndex !== -1 && !state.answeredPlayers.includes(playerIndex)) {
      stopTimer();
      
      state.questionState.phase = 'answering';
      state.questionState.currentAnswerer = playerIndex;
      
      soundManager.playBuzz();
      callbacks.onPlayerBuzzed(playerIndex);
    }
  };
  
  document.addEventListener('keydown', keyboardHandler);
}

export function cleanupKeyboardHandler() {
  if (keyboardHandler) {
    document.removeEventListener('keydown', keyboardHandler);
    keyboardHandler = null;
  }
}
