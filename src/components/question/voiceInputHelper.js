/** Голосовой ввод для вопросов */

import { isVoiceSupported, startListening } from '../../utils/voiceInput.js';
import { i18n } from '../../utils/i18n/index.js';

let recognition = null;

export function setupVoiceInput(input, voiceBtn) {
  const voiceStatus = document.getElementById('voiceStatus');
  
  voiceBtn.addEventListener('click', () => {
    if (recognition) {
      recognition.stop();
      recognition = null;
      voiceStatus.classList.add('hidden');
      voiceBtn.classList.remove('listening');
      return;
    }
    
    voiceStatus.textContent = i18n.t('listening');
    voiceStatus.classList.remove('hidden');
    voiceBtn.classList.add('listening');
    
    const lang = i18n.lang === 'ru' ? 'ru-RU' : 'en-US';
    
    recognition = startListening(
      lang,
      (text) => {
        input.value = text;
        voiceStatus.classList.add('hidden');
        voiceBtn.classList.remove('listening');
        recognition = null;
        input.focus();
      },
      (error) => {
        voiceStatus.textContent = i18n.t('voiceError');
        setTimeout(() => voiceStatus.classList.add('hidden'), 3000);
        voiceBtn.classList.remove('listening');
        recognition = null;
      },
      () => {
        if (voiceStatus.textContent === i18n.t('listening')) {
          voiceStatus.classList.add('hidden');
          voiceBtn.classList.remove('listening');
        }
        recognition = null;
      }
    );
  });
}

export function renderVoiceButton() {
  if (!isVoiceSupported()) {
    return '';
  }
  
  return `
    <button id="voiceBtn" class="voice-btn" title="${i18n.t('voiceInput')}" 
      style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); 
      background: none; border: none; font-size: 1.5rem; cursor: pointer;">
      🎤
    </button>
  `;
}

export function renderVoiceStatus() {
  return `<div id="voiceStatus" class="text-sm text-center mb-md hidden" style="color: var(--color-warning);"></div>`;
}

export function stopVoiceRecognition() {
  if (recognition) {
    recognition.stop();
    recognition = null;
  }
}
