/** Главный модуль вопросов */

import { renderNormalQuestion } from './normalQuestion.js';
import { renderCatQuestion } from './catQuestion.js';
import { renderAuctionQuestion } from './auctionQuestion.js';
import { soundManager } from '../../utils/soundManager/index.js';

export { cleanupQuestion } from './cleanup.js';

export function renderQuestion(state, callbacks) {
  const question = state.currentQuestion;
  
  if (question.type === 'cat' || question.type === 'auction') {
    soundManager.playSpecialQuestion();
  }
  

  if (question.type === 'cat') {
    return renderCatQuestion(state, callbacks);
  } else if (question.type === 'auction') {
    return renderAuctionQuestion(state, callbacks);
  } else {
    return renderNormalQuestion(state, callbacks);
  }
}

// Реэкспорт компонентов для прямого доступа при необходимости
export { renderNormalQuestion, renderCatQuestion, renderAuctionQuestion };
