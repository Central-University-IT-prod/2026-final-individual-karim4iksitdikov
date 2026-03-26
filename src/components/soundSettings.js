/** Компонент настроек звука */

import { soundManager } from '../utils/soundManager/index.js';
import { textToSpeech } from '../utils/textToSpeech.js';
import { i18n } from '../utils/i18n/index.js';

export function renderSoundSettings() {
  const settings = soundManager.getSettings();
  const ttsEnabled = textToSpeech.isEnabled();
  const ttsSupported = textToSpeech.isSupported();
  
  const soundIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
  const muteIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

  return `
    <div class="sound-settings">
      <button class="icon-btn sound-toggle" id="soundToggle" title="${settings.enabled ? i18n.t('mute') : i18n.t('unmute')}">
        ${settings.enabled ? soundIcon : muteIcon}
      </button>
      <div class="sound-panel" id="soundPanel" style="display: none;">
        <h4>${i18n.t('soundSettings')}</h4>
        
        <div class="sound-section">
          <h5 style="margin-bottom: 10px; color: var(--color-text-secondary);">${i18n.t('soundEffects')}</h5>
          <div class="sound-control">
            <label>
              <input type="checkbox" id="soundEnabled" ${settings.enabled ? 'checked' : ''} />
              <span>${i18n.t('enableSounds')}</span>
            </label>
          </div>
          <div class="sound-control">
            <label for="soundVolume">${i18n.t('volume')}: <span id="volumeValue">${Math.round(settings.volume * 100)}%</span></label>
            <input 
              type="range" 
              id="soundVolume" 
              min="0" 
              max="100" 
              value="${settings.volume * 100}"
              ${!settings.enabled ? 'disabled' : ''}
            />
          </div>
          <button class="btn btn-sm btn-secondary" id="testSound">${i18n.t('testSound')}</button>
        </div>

        ${ttsSupported ? `
          <hr style="margin: 15px 0; border: none; border-top: 1px solid var(--color-border);" />
          
          <div class="sound-section">
            <h5 style="margin-bottom: 10px; color: var(--color-text-secondary);">${i18n.t('voiceSettings')}</h5>
            <div class="sound-control">
              <label>
                <input type="checkbox" id="ttsEnabled" ${ttsEnabled ? 'checked' : ''} />
                <span>${i18n.t('speakQuestions')}</span>
              </label>
            </div>
            <div class="sound-control">
              <label for="ttsRate">${i18n.t('speed')}: <span id="rateValue">${textToSpeech.rate.toFixed(1)}x</span></label>
              <input 
                type="range" 
                id="ttsRate" 
                min="5" 
                max="20" 
                step="1"
                value="${textToSpeech.rate * 10}"
                ${!ttsEnabled ? 'disabled' : ''}
              />
            </div>
            <button class="btn btn-sm btn-secondary" id="testTTS" ${!ttsEnabled ? 'disabled' : ''}>${i18n.t('testVoice')}</button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export function setupSoundSettings() {
  const toggleBtn = document.getElementById('soundToggle');
  const panel = document.getElementById('soundPanel');
  const enabledCheckbox = document.getElementById('soundEnabled');
  const volumeSlider = document.getElementById('soundVolume');
  const volumeValue = document.getElementById('volumeValue');
  const testBtn = document.getElementById('testSound');
  
  // TTS элементы
  const ttsEnabledCheckbox = document.getElementById('ttsEnabled');
  const ttsRateSlider = document.getElementById('ttsRate');
  const rateValue = document.getElementById('rateValue');
  const testTTSBtn = document.getElementById('testTTS');
  
  if (!toggleBtn || !panel) return;

  const soundIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
  const muteIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;
  
  // Перемещаем панель в body для корректного z-index
  if (panel.parentElement !== document.body) {
    document.body.appendChild(panel);
  }
  
  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isVisible = panel.style.display === 'block';
    panel.style.display = isVisible ? 'none' : 'block';
  });
  
  // Настройки звуковых эффектов
  if (enabledCheckbox) {
    enabledCheckbox.addEventListener('change', (e) => {
      const enabled = e.target.checked;
      soundManager.setEnabled(enabled);
      toggleBtn.innerHTML = enabled ? soundIcon : muteIcon;
      toggleBtn.title = enabled ? i18n.t('mute') : i18n.t('unmute');
      volumeSlider.disabled = !enabled;
      
      if (enabled) {
        soundManager.playSelect();
      }
    });
  }
  
  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      const volume = e.target.value / 100;
      soundManager.setVolume(volume);
      volumeValue.textContent = `${Math.round(volume * 100)}%`;
    });
  }
  
  if (testBtn) {
    testBtn.addEventListener('click', () => {
      soundManager.playCorrectAnswer();
    });
  }
  
  // Настройки озвучки (TTS)
  if (ttsEnabledCheckbox) {
    ttsEnabledCheckbox.addEventListener('change', (e) => {
      const enabled = e.target.checked;
      textToSpeech.setEnabled(enabled);
      
      if (ttsRateSlider) ttsRateSlider.disabled = !enabled;
      if (testTTSBtn) testTTSBtn.disabled = !enabled;
      
      if (enabled) {
        textToSpeech.speak(i18n.t('voiceEnabled') || 'Озвучка включена');
      }
    });
  }
  
  if (ttsRateSlider) {
    ttsRateSlider.addEventListener('input', (e) => {
      const rate = e.target.value / 10;
      textToSpeech.setRate(rate);
      rateValue.textContent = `${rate.toFixed(1)}x`;
    });
  }
  
  if (testTTSBtn) {
    testTTSBtn.addEventListener('click', () => {
      const testText = i18n.t('testVoicePhrase') || 'Это тестовая озвучка вопроса. География за триста.';
      textToSpeech.speak(testText);
    });
  }
  
  document.addEventListener('click', (e) => {
    if (panel.style.display === 'block' && 
        !panel.contains(e.target) && 
        !toggleBtn.contains(e.target)) {
      panel.style.display = 'none';
      }
  });
}
