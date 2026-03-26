/** Управление раундами */

import { renderNormalQuestion } from './normalQuestionHandlers.js';
import { renderCatQuestion } from './catQuestionHandlers.js';
import { renderAuctionQuestion } from './auctionQuestionHandlers.js';
import { renderFinal } from '../components/final/index.js';
import { round1Questions, round2Questions, finalQuestion } from '../game/questions/index.js';

export function startRound(gameState, handlers, roundNumber) {
  const questions = roundNumber === 1 ? round1Questions : round2Questions;
  gameState.startRound(roundNumber, questions);
  handlers.saveState();
  handlers.render();
}

export function handleRoundEnd(gameState, handlers) {
  const state = gameState.getState();
  
  if (state.currentRound === 1) {
    startRound(gameState, handlers, 2);
  } else {
    startFinal(gameState, handlers);
  }
}

export function startFinal(gameState, handlers) {
  gameState.setPhase('final');
  gameState.state.currentQuestion = finalQuestion;
  gameState.state.questionState = null;
  handlers.saveState();
  handlers.render();
}

export function renderQuestionPhase(gameState, handlers) {
  const state = gameState.getState();
  const question = state.currentQuestion;

  if (question.type === 'normal') {
    renderNormalQuestion(gameState, handlers);
  } else if (question.type === 'cat') {
    renderCatQuestion(gameState, handlers);
  } else if (question.type === 'auction') {
    renderAuctionQuestion(gameState, handlers);
  }
}

export function renderFinalPhase(gameState, handlers) {
  const state = gameState.getState();
  
  renderFinal(state, {
    onFinalPhaseChange: () => {
      handlers.saveState();
      handlers.render();
    },
    onFinalComplete: () => {
      handlers.endGame();
    }
  });
}
