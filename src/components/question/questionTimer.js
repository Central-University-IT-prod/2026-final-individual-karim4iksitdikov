/** Таймер для вопросов */

import { Timer } from '../../utils/timer.js';
import { i18n } from '../../utils/i18n/index.js';

let currentTimer = null;

export function renderTimerUI(timeRemaining) {
  const timerClass = timeRemaining <= 5 ? 'timer-critical' : 
                     timeRemaining <= 10 ? 'timer-warning' : '';
  
  return `
    <div class="question-timer-container">
      <div class="timer-label">${i18n.t('timeRemaining')}</div>
      <div class="timer-display ${timerClass}" id="timer">
        <span class="timer-number">${timeRemaining}</span>
        <span class="timer-label-small">${i18n.t('seconds')}</span>
      </div>
      <div class="timer-bar">
        <div class="timer-bar-fill" id="timerBar" style="width: ${(timeRemaining / 30) * 100}%"></div>
      </div>
    </div>
  `;
}

export function startQuestionTimer(state, onTimeUpdate, onTimeUp) {
  const qs = state.questionState;
  
  currentTimer = new Timer(
    qs.timeRemaining,
    (remaining) => {
      qs.timeRemaining = remaining;
      updateTimerDisplay(remaining);
      if (onTimeUpdate) onTimeUpdate(remaining);
    },
    () => {
      if (onTimeUp) onTimeUp();
    }
  );
  
  currentTimer.start();
}

function updateTimerDisplay(remaining) {
  const timerEl = document.getElementById('timer');
  if (timerEl) {
    const timerNumber = timerEl.querySelector('.timer-number');
    if (timerNumber) {
      timerNumber.textContent = remaining;
    }
    
    timerEl.classList.remove('timer-warning', 'timer-critical');
    if (remaining <= 5) {
      timerEl.classList.add('timer-critical');
    } else if (remaining <= 10) {
      timerEl.classList.add('timer-warning');
    }
  }
  
  const timerBar = document.getElementById('timerBar');
  if (timerBar) {
    const percentage = (remaining / 30) * 100;
    timerBar.style.width = `${percentage}%`;
  }
}

export function stopTimer() {
  if (currentTimer) {
    currentTimer.stop();
    currentTimer = null;
  }
}

export function getCurrentTimer() {
  return currentTimer;
}
