/** Вступительный экран финала */

import { i18n } from '../../utils/i18n/index.js';

export function renderFinalIntro(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const finalPlayers = state.players.filter(p => p.score > 0);
  const question = state.currentQuestion;
  
  const themeText = i18n.resolve(question.theme);
  
  const html = `
    <div class="screen final-screen">
      <div class="card text-center">
        <h2 class="text-4xl mb-lg">🏆 ${i18n.t('finalRound')}</h2>
        
        <div class="player-scores mb-lg">
          ${finalPlayers.map(p => `
            <div class="player-score-card" style="border-left: 4px solid ${p.color};">
              <div class="player-name">${p.name}</div>
              <div class="player-score">${p.score}</div>
            </div>
          `).join('')}
        </div>
        
        <p class="text-2xl mb-lg">${i18n.t('finalTheme')}:</p>
        <p class="text-3xl mb-lg" style="color: var(--color-primary-light);">
          <strong>${themeText}</strong>
        </p>
        
        <p class="text-lg mb-lg">
          ${i18n.t('finalRules')}
        </p>
        
        <button class="btn btn-primary" id="startBetting">
          ${i18n.t('startBetting')}
        </button>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('startBetting').addEventListener('click', () => {
    state.questionState.phase = 'betting';
    callbacks.onFinalPhaseChange();
  });
}
