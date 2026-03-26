/** Обработчики "Кота в мешке" */

import { renderQuestion } from '../components/question/index.js';
import { cleanupQuestion } from '../components/question/index.js';

export function renderCatQuestion(gameState, handlers) {
  const state = gameState.getState();
  
  renderQuestion(state, {
    onCatPlayerSelected: (playerId) => {
      handlers.saveState();
      handlers.render();
    },
    onCatBetPlaced: (bet) => {
      handlers.saveState();
      handlers.render();
    },
    onCatAnswer: (answer, isCorrect) => {
      handleCatAnswer(gameState, handlers, answer, isCorrect);
    }
  });
}

function handleCatAnswer(gameState, handlers, answer, isCorrect) {
  const state = gameState.getState();
  const bet = state.questionState.bet;
  const answererId = state.questionState.selectedPlayer;

  if (isCorrect) {
    gameState.addScore(answererId, bet);
  } else {
    gameState.subtractScore(answererId, bet);
  }

  // Ответивший игрок выбирает следующий вопрос
  gameState.setCurrentPlayer(answererId);

  cleanupQuestion();
  
  if (gameState.isRoundComplete()) {
    gameState.endRound();
  } else {
    gameState.setPhase('round');
    gameState.setQuestionState(null);
  }
  
  handlers.saveState();
  handlers.render();
}
