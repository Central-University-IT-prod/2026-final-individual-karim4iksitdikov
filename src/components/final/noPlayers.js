/** Финал недоступен (нет игроков с положительным счетом) */

import { i18n } from '../../utils/i18n/index.js';

export function renderNoFinalPlayers(state, callbacks) {
  const container = document.getElementById('gameContainer');
  
  const html = `
    <div class="screen final-screen">
      <div class="card text-center" style="max-width: 600px; margin: 0 auto;">
        <h2 class="text-3xl mb-lg">${i18n.t('finalNotAvailable')}</h2>
        <p class="text-xl mb-lg">
          ${i18n.t('noPositiveScores')}
        </p>
        <button class="btn btn-primary" id="endGame">
          ${i18n.t('endGame')}
        </button>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('endGame').addEventListener('click', () => {
    callbacks.onFinalComplete();
  });
}
