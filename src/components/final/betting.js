/** Фаза ставок финала */

import { validateBet } from '../../utils/validation.js';

export function renderFinalBetting(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const finalPlayers = state.players.filter(p => p.score > 0);
  const qs = state.questionState;
  
  const currentPlayer = finalPlayers.find(p => !(p.id in qs.bets));
  
  if (!currentPlayer) {
    qs.phase = 'playing';
    qs.currentPlayerIndex = 0;
    callbacks.onFinalPhaseChange();
    return;
  }
  
  const html = `
    <div class="screen final-screen">
      <div class="card text-center" style="max-width: 600px; margin: 0 auto;">
        <h2 class="text-2xl mb-lg">Финальная ставка</h2>
        
        <div class="current-answerer" style="border-left: 4px solid ${currentPlayer.color};">
          <p class="text-lg">Делает ставку:</p>
          <p class="answerer-name" style="color: ${currentPlayer.color};">${currentPlayer.name}</p>
          <p class="text-sm">Счет: ${currentPlayer.score}</p>
        </div>
        
        <p class="text-lg mb-md">
          Другие игроки, отвернитесь!
        </p>
        
        <div class="input-group mb-md">
          <label>Ставка (от 1 до ${currentPlayer.score}):</label>
          <input 
            type="number" 
            id="betAmount" 
            class="answer-input"
            min="1"
            max="${currentPlayer.score}"
            value="1"
          />
        </div>
        
        <div id="betError" class="input-error hidden"></div>
        
        <button class="btn btn-primary" id="confirmBet" style="width: 100%;">
          Подтвердить ставку
        </button>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('confirmBet').addEventListener('click', () => {
    const bet = parseInt(document.getElementById('betAmount').value);
    const errorEl = document.getElementById('betError');
    
    const validation = validateBet(bet, 1, currentPlayer.score);
    
    if (!validation.isValid) {
      errorEl.textContent = validation.errors.join('. ');
      errorEl.classList.remove('hidden');
      return;
    }
    
    qs.bets[currentPlayer.id] = bet;
    callbacks.onFinalPhaseChange();
  });
}
