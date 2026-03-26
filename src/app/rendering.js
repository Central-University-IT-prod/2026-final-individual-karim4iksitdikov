/** Утилиты рендеринга */

import { renderBoard, renderRoundEnd, cleanupBoardNavigation } from '../components/board/index.js';
import { cleanupQuestion } from '../components/question/index.js';
import { renderDevControls as renderDevControlsComponent, setupDevControls } from '../components/devMode.js';
import { showConfirm } from '../components/modal.js';
import { renderQuestionPhase, renderFinalPhase, handleRoundEnd } from './roundHandlers.js';
import { renderGameEnd } from './gameEndScreen.js';
import { i18n } from '../utils/i18n/index.js';

export function render(gameState, handlers, devControlsOpen, renderDevControls) {
  const state = gameState.getState();

  const devModeCheckbox = document.getElementById('devMode');
  if (devModeCheckbox) {
    devModeCheckbox.checked = state.devMode;
  }

  renderDevControls();

  switch (state.phase) {
    case 'setup':
      handlers.startSetup();
      break;
    case 'round':
      renderBoard(state, (themeIndex, questionIndex) => {
        handleQuestionSelect(gameState, handlers, themeIndex, questionIndex);
      }, () => {
        handlers.endGame();
      });
      break;
    case 'question':
      renderQuestionPhase(gameState, handlers);
      break;
    case 'roundEnd':
      renderRoundEnd(state, () => {
        handleRoundEnd(gameState, handlers);
      });
      break;
    case 'final':
      renderFinalPhase(gameState, handlers);
      break;
    case 'gameEnd':
      renderGameEnd(gameState, handlers);
      break;
  }
}

function handleQuestionSelect(gameState, handlers, themeIndex, questionIndex) {
  cleanupQuestion();
  cleanupBoardNavigation();
  const success = gameState.selectQuestion(themeIndex, questionIndex);
  if (success) {
    handlers.saveState();
    handlers.render();
  }
}

export function renderDevControls(gameState, handlers, devControlsOpen) {
  const state = gameState.getState();
  
  if (!state.devMode || !devControlsOpen || state.phase === 'setup') {
    const existingControls = document.getElementById('devControls');
    if (existingControls) {
      existingControls.remove();
    }
    return;
  }

  let controlsDiv = document.getElementById('devControls');
  if (!controlsDiv) {
    const html = renderDevControlsComponent(state, (playerIndex, newScore) => {
      gameState.setScore(playerIndex, newScore);
      handlers.saveState();
      handlers.render();
    });

    document.body.insertAdjacentHTML('beforeend', html);
    
    setupDevControls(
      state,
      (playerIndex, newScore) => {
        gameState.setScore(playerIndex, newScore);
        handlers.saveState();
        handlers.render();
      },
      () => {
        handlers.setDevControlsOpen(false);
        handlers.render();
      },
      async () => {
        // Режим разработчика: Перейти к следующему раунду
        const confirmed = await showConfirm(i18n.t('nextRoundConfirm'), {
          title: i18n.t('nextRoundTitle'),
          confirmText: i18n.t('forward'),
          isDanger: true
        });
        if (confirmed) {
          handleRoundEnd(gameState, handlers);
        }
      }
    );
  }
}

export function renderLoading() {
  const container = document.getElementById('gameContainer');
  const loadingText = i18n.resolve({ ru: 'Загрузка...', en: 'Loading...' });
  
  container.innerHTML = `
    <div class="loading-screen">
      <div class="spinner"></div>
      <div class="loading-text">${loadingText}</div>
    </div>
  `;
}
