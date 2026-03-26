/** Экран завершения раунда */

import { i18n } from '../../utils/i18n/index.js';
import { renderPlayerScores } from './playerScores.js';

export function renderRoundEnd(state, onContinue) {
  const container = document.getElementById('gameContainer');
  
  const nextRoundText = state.currentRound === 1 
    ? i18n.t('startRound2') 
    : i18n.t('goToFinal');
  
  const html = `
    <div class="screen round-end-screen">
      <div class="card text-center" style="max-width: 800px; margin: 0 auto;">
        <h2 class="text-3xl mb-lg">${i18n.t('round')} ${state.currentRound} ${i18n.t('completed')}</h2>
        
        ${renderPlayerScores(state)}
        
        <button class="btn btn-primary mt-lg" id="continueBtn">
          ${nextRoundText}
        </button>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('continueBtn').addEventListener('click', onContinue);
}
