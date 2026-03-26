/** Фаза ставки для "Кота в мешке" */

import { i18n } from '../../utils/i18n/index.js';
import { renderPlayerScores } from './shared.js';

export function renderBetting(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const question = state.currentQuestion;
  const selectedPlayer = state.players[state.questionState.selectedPlayer];
  const minBet = state.currentRound === 1 ? 100 : 200;
  const maxBet = state.currentRound === 1 ? 500 : 1000;
  const themeText = i18n.resolve(question.theme);
  
  const html = `
    <div class="screen question-screen">
      ${renderPlayerScores(state)}
      
      <div class="card text-center">
        <h2 class="text-2xl mb-lg" style="color: var(--color-warning);">🎁 ${i18n.t('catInBag')}</h2>
        <p class="text-xl mb-md">${i18n.t('theme')}: <strong>${themeText}</strong></p>
        <p class="text-lg mb-lg">
          <strong style="color: ${selectedPlayer.color};">${selectedPlayer.name}</strong>, ${i18n.t('makeBet')}:
        </p>
        
        <div style="max-width: 400px; margin: 0 auto;">
          <div class="input-group mb-md">
            <label>${i18n.t('selectBet')}:</label>
            <select id="betAmount" class="answer-input">
              <option value="${minBet}">${minBet}</option>
              <option value="${maxBet}">${maxBet}</option>
            </select>
          </div>
          
          <div id="betError" class="input-error hidden"></div>
          
          <button class="btn btn-primary" id="confirmBet" style="width: 100%;">
            ${i18n.t('confirmBet')}
          </button>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('confirmBet').addEventListener('click', () => {
    const bet = parseInt(document.getElementById('betAmount').value);
    state.questionState.bet = bet;
    state.questionState.phase = 'answering';
    state.currentPlayerIndex = state.questionState.selectedPlayer;
    
    callbacks.onCatBetPlaced(bet);
  });
}
