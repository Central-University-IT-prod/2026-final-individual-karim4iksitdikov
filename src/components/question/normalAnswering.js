/** Фаза ответа для обычных вопросов */

import { checkAnswer } from '../../utils/validation.js';
import { soundManager } from '../../utils/soundManager/index.js';
import { i18n } from '../../utils/i18n/index.js';
import { setupVoiceInput, renderVoiceButton, renderVoiceStatus } from './voiceInputHelper.js';
import { cleanupKeyboardHandler } from './normalWaiting.js';
import { stopVoiceRecognition } from './voiceInputHelper.js';

export function renderAnsweringPhase(state) {
  const answerer = state.players[state.questionState.currentAnswerer];
  
  return `
    <div class="current-answerer" style="border-left: 4px solid ${answerer.color};">
      <p class="text-lg">${i18n.t('answering')}</p>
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
    
    <div class="answer-buttons">
      <button class="btn btn-success" id="submitAnswer">${i18n.t('submit')}</button>
      <button class="btn btn-secondary" id="skipAnswer">${i18n.t('skip')}</button>
    </div>
  `;
}

export function setupAnswerHandlers(state, callbacks) {
  const input = document.getElementById('answerInput');
  const submitBtn = document.getElementById('submitAnswer');
  const skipBtn = document.getElementById('skipAnswer');
  const voiceBtn = document.getElementById('voiceBtn');
  
  if (voiceBtn) {
    setupVoiceInput(input, voiceBtn);
  }
  
  const handleSubmit = () => {
    const answer = input.value.trim();
    if (!answer) return;
    
    const answerText = i18n.resolve(state.currentQuestion.answer);
    const isCorrect = checkAnswer(answer, answerText);
    
    soundManager[isCorrect ? 'playCorrectAnswer' : 'playWrongAnswer']();
    cleanupHandlers();
    callbacks.onAnswer(state.questionState.currentAnswerer, answer, isCorrect);
  };
  
  submitBtn.addEventListener('click', handleSubmit);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSubmit();
  });
  
  skipBtn.addEventListener('click', () => {
    cleanupHandlers();
    callbacks.onAnswer(state.questionState.currentAnswerer, '', false);
  });
}

function cleanupHandlers() {
  cleanupKeyboardHandler();
  stopVoiceRecognition();
}
