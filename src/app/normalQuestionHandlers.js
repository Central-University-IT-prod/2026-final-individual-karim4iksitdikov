/** Обработчики обычных вопросов */

import { renderQuestion } from '../components/question/index.js';
import { cleanupQuestion } from '../components/question/index.js';

export function renderNormalQuestion(gameState, handlers) {
  const state = gameState.getState();
  
  renderQuestion(state, {
    onPlayerBuzzed: (playerIndex) => {
      handlers.saveState();
      handlers.render();
    },
    onAnswer: (playerIndex, answer, isCorrect) => {
      handleNormalAnswer(gameState, handlers, playerIndex, answer, isCorrect);
    },
    onTimeUp: () => {
      handleNormalTimeUp(gameState, handlers);
    }
  });
}

function handleNormalAnswer(gameState, handlers, playerIndex, answer, isCorrect) {
  const state = gameState.getState();
  const question = state.currentQuestion;

  if (isCorrect) {
    gameState.addScore(playerIndex, question.price);
    gameState.setCurrentPlayer(playerIndex);
    cleanupQuestion();
    
    if (gameState.isRoundComplete()) {
      gameState.endRound();
    } else {
      gameState.setPhase('round');
      gameState.setQuestionState(null);
    }
    
    handlers.saveState();
    handlers.render();
  } else {
    gameState.subtractScore(playerIndex, question.price);
    gameState.playerBuzzed(playerIndex);
    
    // Проверяем, ответили ли все игроки
    if (state.answeredPlayers.length >= state.players.length) {
      cleanupQuestion();
      
      if (gameState.isRoundComplete()) {
        gameState.endRound();
      } else {
        gameState.setPhase('round');
        gameState.setQuestionState(null);
      }
      
      handlers.saveState();
      handlers.render();
    } else {
      state.questionState.phase = 'waiting';
      state.questionState.timeRemaining = 30;
      handlers.saveState();
      handlers.render();
    }
  }
}

function handleNormalTimeUp(gameState, handlers) {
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
