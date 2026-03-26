/** Выбор игрока для вопроса "Кот в мешке" */

import { i18n } from '../../utils/i18n/index.js';
import { renderPlayerScores } from './shared.js';

export function renderPlayerSelection(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const currentPlayer = state.players[state.currentPlayerIndex];
  const otherPlayers = state.players.filter((_, i) => i !== state.currentPlayerIndex);
  
  const html = `
    <div class="screen question-screen">
      ${renderPlayerScores(state)}
      
      <div class="card text-center">
        <h2 class="text-2xl mb-lg" style="color: var(--color-warning);">🎁 ${i18n.t('catInBag')}</h2>
        <p class="text-xl mb-lg">
          <strong style="color: ${currentPlayer.color};">${currentPlayer.name}</strong>, выберите, кому передать вопрос:
        </p>
        
        <div style="display: flex; gap: var(--spacing-md); justify-content: center;">
          ${otherPlayers.map(p => `
            <button class="btn btn-primary select-player" data-player="${p.id}">
              ${p.name}
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.querySelectorAll('.select-player').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const playerId = parseInt(e.target.dataset.player);
      state.questionState.selectedPlayer = playerId;
      state.questionState.phase = 'betting';
      callbacks.onCatPlayerSelected(playerId);
    });
  });
}
