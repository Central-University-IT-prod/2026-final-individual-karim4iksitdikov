/** Общие компоненты для вопросов */

import { i18n } from '../../utils/i18n/index.js';
import { textToSpeech } from '../../utils/textToSpeech.js';

export function renderPlayerScores(state) {
  const playersHtml = state.players.map(player => `
    <div class="player-score-card" style="border-left: 4px solid ${player.color};">
      <div class="player-name">${player.name}</div>
      <div class="player-score">${player.score}</div>
    </div>
  `).join('');
  
  return `
    <div class="player-scores">
      ${playersHtml}
    </div>
  `;
}

export function getKeyDisplay(keyCode) {
  const keyMap = {
    'Digit1': '1',
    'Digit2': '2',
    'Digit3': '3',
    'Digit4': '4',
    'Digit5': '5'
  };
  return keyMap[keyCode] || keyCode;
}

export function renderQuestionHeader(question) {
  const themeText = i18n.resolve(question.theme);
  
  return `
    <div class="question-header">
      <div class="question-theme-badge">
        <span class="theme-label">${i18n.t('theme')}:</span>
        <span class="theme-name">${themeText}</span>
      </div>
      <div class="question-price-badge">${question.price}</div>
    </div>
  `;
}

export function renderQuestionContent(question) {
  const questionText = i18n.resolve(question.question);
  
  return `
    <div class="question-content">
      <p class="question-text">${questionText}</p>
    </div>
  `;
}

export function renderDevAnswer(state, question) {
  if (!state.devMode) return '';
  
  const answerText = i18n.resolve(question.answer);
  return `<div class="dev-answer">${i18n.t('answer')}: ${answerText}</div>`;
}

/**
 * Озвучивает текст вопроса
 * @param {Object} question - объект вопроса
 */
export function speakQuestion(question) {
  if (!question) return;
  
  const questionText = i18n.resolve(question.question);
  const themeText = i18n.resolve(question.theme);
  
  // Формируем полный текст для озвучки
  const fullText = `${themeText}. ${questionText}`;
  
  // Озвучиваем с небольшой задержкой для плавности
  setTimeout(() => {
    textToSpeech.speak(fullText);
  }, 300);
}

/**
 * Останавливает озвучку
 */
export function stopSpeaking() {
  textToSpeech.stop();
}
