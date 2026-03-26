/** Фаза ответов финала */

import { i18n } from '../../utils/i18n/index.js';
import { isVoiceSupported } from '../../utils/voiceInput.js';
import { handleFinalAnswer, setupVoiceInput, startAnswerTimer } from './playingLogic.js';

export function renderFinalPlaying(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const finalPlayers = state.players.filter(p => p.score > 0);
  const qs = state.questionState;
  const currentPlayer = finalPlayers[qs.currentPlayerIndex];
  
  if (currentPlayer.id in qs.answers) {
    qs.currentPlayerIndex++;
    if (qs.currentPlayerIndex >= finalPlayers.length) {
      qs.phase = 'results';
    }
    callbacks.onFinalPhaseChange();
    return;
  }
  
  if (!qs.readyShown) {
    renderReadyScreen(container, currentPlayer, qs, callbacks);
    return;
  }
  
  // Показать вопрос
  renderQuestionScreen(container, state, currentPlayer, qs, callbacks);
}

function renderReadyScreen(container, currentPlayer, qs, callbacks) {
  const html = `
    <div class="screen final-screen">
      <div class="card text-center" style="max-width: 600px; margin: 0 auto;">
        <h2 class="text-2xl mb-lg">${i18n.t('finalRound')}</h2>
        
        <div class="current-answerer" style="border-left: 4px solid ${currentPlayer.color};">
          <p class="text-lg">${i18n.t('preparing')}:</p>
          <p class="answerer-name" style="color: ${currentPlayer.color};">${currentPlayer.name}</p>
        </div>
        
        <p class="text-lg mb-lg">
          ${i18n.t('othersTurnAway')}
        </p>
        
        <button class="btn btn-primary" id="readyBtn">
          ${i18n.t('readyForQuestion')}
        </button>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('readyBtn').addEventListener('click', () => {
    qs.readyShown = true;
    qs.timeRemaining = 60;
    callbacks.onFinalPhaseChange();
  });
}

function renderQuestionScreen(container, state, currentPlayer, qs, callbacks) {
  const question = state.currentQuestion;
  const themeText = i18n.resolve(question.theme);
  const questionText = i18n.resolve(question.question);
  const answerText = i18n.resolve(question.answer);
  const showVoiceBtn = isVoiceSupported();
  
  const html = `
    <div class="screen final-screen">
      <div class="card">
        <div class="question-header">
          <div class="question-theme">${themeText}</div>
          <div class="question-timer ${qs.timeRemaining <= 10 ? 'low' : ''}" id="timer">
            ${qs.timeRemaining}
          </div>
        </div>
        
        <div class="question-content">
          <p class="question-text">${questionText}</p>
        </div>
        
        <div class="current-answerer" style="border-left: 4px solid ${currentPlayer.color};">
          <p class="answerer-name" style="color: ${currentPlayer.color};">${currentPlayer.name}</p>
          <p class="text-sm">${i18n.t('bet')}: ${qs.bets[currentPlayer.id]}</p>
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
          ${showVoiceBtn ? `
            <button id="voiceBtn" class="voice-btn" title="${i18n.t('voiceInput')}" 
              style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); 
              background: none; border: none; font-size: 1.5rem; cursor: pointer;">
              🎤
            </button>
          ` : ''}
        </div>
        <div id="voiceStatus" class="text-sm text-center mb-md hidden" 
          style="color: var(--color-warning);"></div>
        
        <button class="btn btn-success" id="submitAnswer" style="width: 100%;">
          ${i18n.t('submit')}
        </button>
        
        ${state.devMode ? `<div class="dev-answer">${i18n.t('answer')}: ${answerText}</div>` : ''}
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  // Запустить таймер
  startAnswerTimer(qs, () => {
    handleFinalAnswer('', callbacks, currentPlayer, qs, state);
  });
  
  const input = document.getElementById('answerInput');
  const voiceBtn = document.getElementById('voiceBtn');
  const voiceStatus = document.getElementById('voiceStatus');
  
  if (voiceBtn) setupVoiceInput(input, voiceBtn, voiceStatus);
  
  const handleSubmit = () => {
    handleFinalAnswer(input.value.trim(), callbacks, currentPlayer, qs, state);
  };
  
  document.getElementById('submitAnswer').addEventListener('click', handleSubmit);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSubmit();
  });
}