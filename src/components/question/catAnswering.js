/** Фаза ответа для "Кота в мешке" */

import { checkAnswer } from '../../utils/validation.js';
import { soundManager } from '../../utils/soundManager/index.js';
import { i18n } from '../../utils/i18n/index.js';
import { renderPlayerScores, renderDevAnswer, speakQuestion } from './shared.js';
import { setupVoiceInput, renderVoiceButton, renderVoiceStatus } from './voiceInputHelper.js';

export function renderAnswering(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const question = state.currentQuestion;
  const answerer = state.players[state.questionState.selectedPlayer];
  const themeText = i18n.resolve(question.theme);
  const questionText = i18n.resolve(question.question);
  const answerText = i18n.resolve(question.answer);
  
  const html = `
    <div class="screen question-screen">
      ${renderPlayerScores(state)}
      
      <div class="card">
        <div class="question-header">
          <div class="question-theme">${themeText}</div>
          <div style="color: var(--color-warning);">${i18n.t('bet')}: ${state.questionState.bet}</div>
        </div>
        
        <div class="question-content">
          <p class="question-text">${questionText}</p>
        </div>
        
        <div class="current-answerer" style="border-left: 4px solid ${answerer.color};">
          <p class="answerer-name" style="color: ${answerer.color};">${answerer.name}</p>
        </div>
        
        <div class="answer-input-wrapper" style="position: relative; margin-bottom: var(--spacing-md);">
          <input 
            type="text" 
            id="answerInput" 
            class="answer-input" 
            placeholder="${i18n.t('enterAnswer')}"
            autofocus
            style="padding-right: 50px;" 
          />
          ${renderVoiceButton()}
        </div>
        ${renderVoiceStatus()}
        
        <button class="btn btn-success" id="submitAnswer" style="width: 100%;">
          ${i18n.t('submit')}
        </button>
        
        ${renderDevAnswer(state, question)}
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  setupAnswerHandlers(callbacks, answerText);
  speakQuestion(question);
}

/**
 * Настройка обработчиков ввода ответа
 */
function setupAnswerHandlers(callbacks, answerText) {
  const input = document.getElementById('answerInput');
  const voiceBtn = document.getElementById('voiceBtn');
  
  if (voiceBtn) {
    setupVoiceInput(input, voiceBtn);
  }
  
  const handleSubmit = () => {
    const answer = input.value.trim();
    const isCorrect = checkAnswer(answer, answerText);
    
    soundManager[isCorrect ? 'playCorrectAnswer' : 'playWrongAnswer']();
    
    callbacks.onCatAnswer(answer, isCorrect);
  };
  
  document.getElementById('submitAnswer').addEventListener('click', handleSubmit);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSubmit();
  });
}
