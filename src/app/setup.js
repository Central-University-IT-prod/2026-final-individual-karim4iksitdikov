/** Утилиты инициализации приложения */

import { soundManager } from '../utils/soundManager/index.js';
import { i18n } from '../utils/i18n/index.js';
import { renderSoundSettings, setupSoundSettings as setupSoundSettingsComponent } from '../components/soundSettings.js';
import { showConfirm } from '../components/modal.js';
import { cleanupQuestion } from '../components/question/index.js';

export function setupSoundSettings() {
  const container = document.getElementById('soundSettingsContainer');
  if (container) {
    container.innerHTML = renderSoundSettings();
    setupSoundSettingsComponent();
    
    // Инициализация аудио при первом клике
    document.addEventListener('click', () => {
      soundManager.initAudioContext();
    }, { once: true });
  }
}

export function setupTheme() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
  const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;

  const updateIcon = (isLight) => {
    themeToggle.innerHTML = isLight ? moonIcon : sunIcon;
    themeToggle.title = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";
  };

  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light-theme');
    updateIcon(true);
  } else {
    updateIcon(false);
  }

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-theme');
    const isLight = document.documentElement.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    updateIcon(isLight);
  });
}

export function setupLogoSkip(gameState, saveState, render) {
  const logo = document.getElementById('gameLogo');
  if (!logo) return;

  logo.style.cursor = 'pointer';
  logo.title = 'Skip Question / Return to Board';

  logo.addEventListener('click', async () => {
    const state = gameState.getState();
    
    if (state.phase === 'question') {
      const confirmed = await showConfirm(
        i18n.t('skipQuestionConfirm'),
        {
          title: i18n.t('skipQuestionTitle'),
          confirmText: i18n.t('skip'),
          isDanger: true
        }
      );

      if (confirmed) {
        cleanupQuestion();
        
        if (gameState.isRoundComplete()) {
          gameState.endRound();
        } else {
          gameState.setPhase('round');
          gameState.setQuestionState(null);
        }
        
        saveState();
        render();
      }
    }
  });
}

export function setupLanguage(updateStaticText, setupSoundSettings, render) {
  const toggleBtn = document.getElementById('langToggle');
  if (!toggleBtn) return;
  
  updateStaticText();
  
  toggleBtn.addEventListener('click', () => {
    i18n.toggle();
  });
  
  i18n.subscribe(() => {
    updateStaticText();
    setupSoundSettings();
    render();
  });
}

export function updateStaticText() {
  const logo = document.getElementById('gameLogo');
  if (logo) logo.alt = i18n.t('appTitle');
  
  const devModeLabel = document.querySelector('.dev-mode-toggle span');
  if (devModeLabel) devModeLabel.textContent = i18n.t('devMode');
}

export function setupDevModeToggle(gameState, saveState, render, setDevControlsOpen) {
  const devModeCheckbox = document.getElementById('devMode');
  if (devModeCheckbox) {
    devModeCheckbox.addEventListener('change', (e) => {
      gameState.state.devMode = e.target.checked;
      setDevControlsOpen(e.target.checked);
      saveState();
      render();
    });
  }
}
