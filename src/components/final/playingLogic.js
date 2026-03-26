/** Логика фазы ответов финала */

import { Timer } from '../../utils/timer.js';
import { checkAnswer } from '../../utils/validation.js';
import { i18n } from '../../utils/i18n/index.js';
import { startListening, isVoiceSupported } from '../../utils/voiceInput.js';
import { setTimer, clearTimer, setRecognition, clearRecognition, getRecognition } from './shared.js';

export function handleFinalAnswer(answer, callbacks, currentPlayer, qs, state) {
  clearTimer();
  clearRecognition();
  
  const answerText = i18n.resolve(state.currentQuestion.answer);
  const isCorrect = answer ? checkAnswer(answer, answerText) : false;
  
  qs.answers[currentPlayer.id] = {
    answer,
    isCorrect
  };
  
  qs.readyShown = false;
  
  callbacks.onFinalPhaseChange();
}

export function setupVoiceInput(input, voiceBtn, voiceStatus) {
  voiceBtn.addEventListener('click', () => {
    // Переключить прослушивание
    const currentRecognition = getRecognition();
    if (currentRecognition) {
      currentRecognition.stop();
      setRecognition(null);
      voiceStatus.classList.add('hidden');
      voiceBtn.classList.remove('listening');
      return;
    }
    
    voiceStatus.textContent = i18n.t('listening');
    voiceStatus.classList.remove('hidden');
    voiceBtn.classList.add('listening');
    
    const lang = i18n.lang === 'ru' ? 'ru-RU' : 'en-US';
    
    const recognition = startListening(
      lang,
      (text) => {
        input.value = text;
        voiceStatus.classList.add('hidden');
        voiceBtn.classList.remove('listening');
        setRecognition(null);
        input.focus();
      },
      (error) => {
        voiceStatus.textContent = i18n.t('voiceError');
        setTimeout(() => {
          voiceStatus.classList.add('hidden');
        }, 3000);
        voiceBtn.classList.remove('listening');
        setRecognition(null);
      },
      () => {
        // Обработчик завершения
        if (voiceStatus.textContent === i18n.t('listening')) {
          voiceStatus.classList.add('hidden');
          voiceBtn.classList.remove('listening');
        }
        setRecognition(null);
      }
    );
    
    setRecognition(recognition);
  });
}

export function startAnswerTimer(qs, onTimeUp) {
  clearTimer();
  
  const timer = new Timer(
    qs.timeRemaining,
    (remaining) => {
      qs.timeRemaining = remaining;
      const timerEl = document.getElementById('timer');
      if (timerEl) {
        timerEl.textContent = remaining;
        if (remaining <= 10) {
          timerEl.classList.add('low');
        }
      }
    },
    onTimeUp
  );
  
  setTimer(timer);
  timer.start();
}
