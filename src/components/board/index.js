/** Компонент игровой доски */

import { soundManager } from '../../utils/soundManager/index.js';
import { i18n } from '../../utils/i18n/index.js';
import { showConfirm } from '../modal.js';
import { renderPlayerScores } from './playerScores.js';
import { renderBoardTable } from './boardTable.js';
import { 
  findFirstAvailable, 
  updateSelectedCell, 
  setupKeyboardNavigation 
} from './navigation.js';

export function renderBoard(state, onQuestionSelect, onEndGame) {
  const container = document.getElementById('gameContainer');
  
  const currentPlayer = state.players[state.currentPlayerIndex];
  
  const html = `
    <div class="screen board-screen">
      ${renderPlayerScores(state)}
      
      <div class="board-info text-center mb-lg">
        <h2 class="text-2xl">${i18n.t('round')} ${state.currentRound}</h2>
        <p class="text-lg" style="color: ${currentPlayer.color};">
          ${i18n.t('selectsQuestion')}: <strong>${currentPlayer.name}</strong>
        </p>
        <p class="text-sm" style="color: var(--color-text-secondary); margin-top: var(--spacing-sm);">
          ${i18n.t('useArrows')}
        </p>
      </div>
      
      <div class="game-board">
        ${renderBoardTable(state)}
      </div>

      <div class="text-center" style="margin-top: 100px;">
        <button id="forceEndGameBtn" class="btn btn-danger" style="font-size: 1.2rem; padding: 16px 32px; color: white;">
          ${i18n.t('endGame') || 'Завершить игру'}
        </button>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('forceEndGameBtn').addEventListener('click', async () => {
    const confirmed = await showConfirm(
      i18n.t('endGameEarly'),
      {
        title: i18n.t('endGameTitle'),
        confirmText: i18n.t('endGame'),
        isDanger: true
      }
    );
    
    if (confirmed) {
      onEndGame();
    }
  });
  
  state.board.forEach((row, themeIndex) => {
    row.questions.forEach((question, questionIndex) => {
      const cell = document.getElementById(`q-${themeIndex}-${questionIndex}`);
      if (cell && !question.played) {
        cell.addEventListener('click', () => {
          soundManager.playClick();
          onQuestionSelect(themeIndex, questionIndex);
        });
      }
    });
  });
  
  findFirstAvailable(state);
  updateSelectedCell();
  setupKeyboardNavigation(state, onQuestionSelect);
}

export { cleanupBoardNavigation } from './navigation.js';

export { renderRoundEnd } from './roundEnd.js';
