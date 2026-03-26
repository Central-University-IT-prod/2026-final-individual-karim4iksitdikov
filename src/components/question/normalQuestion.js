/** Компонент обычных вопросов */

import { soundManager } from '../../utils/soundManager/index.js';
import { renderPlayerScores, renderQuestionHeader, renderQuestionContent, renderDevAnswer, speakQuestion } from './shared.js';
import { renderTimerUI, startQuestionTimer, stopTimer } from './questionTimer.js';
import { renderWaitingPhase, setupKeyboardHandler, cleanupKeyboardHandler } from './normalWaiting.js';
import { renderAnsweringPhase, setupAnswerHandlers } from './normalAnswering.js';
import { stopVoiceRecognition } from './voiceInputHelper.js';

export function renderNormalQuestion(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const question = state.currentQuestion;
  
  if (!state.questionState) {
    state.questionState = {
      phase: 'waiting',
      currentAnswerer: null,
      timeRemaining: 30
    };
  }
  
  const qs = state.questionState;
  
  const html = `
    <div class="screen question-screen">
      ${renderPlayerScores(state)}
      ${renderTimerUI(qs.timeRemaining)}
      ${renderQuestionHeader(question)}
      ${renderQuestionContent(question)}
      
      <div class="question-answer-section">
        ${renderAnswerSection(state)}
      </div>
      
      ${renderDevAnswer(state, question)}
    </div>
  `;
  
  container.innerHTML = html;
  
  stopTimer();
  
  if (qs.phase === 'waiting') {
    startQuestionTimer(state, null, () => handleTimeUp(state, callbacks));
    setupKeyboardHandler(state, callbacks);
    speakQuestion(question);
  } else if (qs.phase === 'answering') {
    setupAnswerHandlers(state, callbacks);
  }
}

function renderAnswerSection(state) {
  const qs = state.questionState;
  
  if (qs.phase === 'waiting') {
    return renderWaitingPhase(state);
  } else if (qs.phase === 'answering') {
    return renderAnsweringPhase(state);
  }
  
  return '';
}

function handleTimeUp(state, callbacks) {
  cleanupHandlers();
  soundManager.playTimeout();
  callbacks.onTimeUp();
}

function cleanupHandlers() {
  cleanupKeyboardHandler();
  stopVoiceRecognition();
}
