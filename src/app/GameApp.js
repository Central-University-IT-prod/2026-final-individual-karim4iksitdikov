/** Главный класс игрового приложения */

import { gameState } from '../game/gameState/index.js';
import { storage } from '../game/storage.js';
import { renderProfileSelect } from '../components/profileSelect/index.js';
import { showConfirm } from '../components/modal.js';
import { i18n } from '../utils/i18n/index.js';
import { 
  setupSoundSettings,
  setupTheme, 
  setupLogoSkip, 
  setupLanguage, 
  updateStaticText,
  setupDevModeToggle 
} from './setup.js';
import { render, renderDevControls, renderLoading } from './rendering.js';
import { endGame } from './gameEndLogic.js';
import { startRound } from './roundHandlers.js';

export class GameApp {
  constructor() {
    this.state = gameState;
    this.devControlsOpen = false;
    this.init();
  }

  async init() {
    setupLanguage(
      updateStaticText, 
      () => setupSoundSettings(),
      () => this.render()
    );

    setupTheme();

    setupSoundSettings();
    
    setupDevModeToggle(
      this.state,
      () => this.saveState(),
      () => this.render(),
      (open) => { this.devControlsOpen = open; }
    );
    
    setupLogoSkip(
      this.state,
      () => this.saveState(),
      () => this.render()
    );

    // Проверяем, есть ли сохраненная игра
    const savedState = storage.loadState();
    if (savedState) {
      const resume = await showConfirm(
        i18n.t('foundSavedGame'), 
        {
          title: i18n.t('resumeGameTitle'),
          confirmText: i18n.t('resume'),
          cancelText: i18n.t('startNew')
        }
      );
      if (resume) {
        this.state.setState(savedState);
        
        const devModeCheckbox = document.getElementById('devMode');
        if (devModeCheckbox) {
          devModeCheckbox.checked = savedState.devMode || false;
          this.state.state.devMode = savedState.devMode || false;
          this.devControlsOpen = savedState.devMode || false;
        }
        
        this.render();
        return;
      } else {
        storage.clearState();
      }
    }

    this.startSetup();
  }

  startSetup() {
    window.currentProfileSelectCallback = async (selectedProfiles) => {
      this.state.setupPlayers(selectedProfiles);
      
      renderLoading();
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      startRound(this.state, this.getHandlers(), 1);
    };
    renderProfileSelect(window.currentProfileSelectCallback);
  }

  render() {
    render(
      this.state,
      this.getHandlers(),
      this.devControlsOpen,
      () => this.renderDevControls()
    );
  }

  renderDevControls() {
    renderDevControls(
      this.state,
      this.getHandlers(),
      this.devControlsOpen
    );
  }

  endGame() {
    endGame(this.state, this.getHandlers());
  }

  saveState() {
    storage.saveState(this.state.getState());
  }

  /**
   * Получить объект обработчиков для передачи в модули
   */
  getHandlers() {
    return {
      saveState: () => this.saveState(),
      render: () => this.render(),
      startSetup: () => this.startSetup(),
      endGame: () => this.endGame(),
      setDevControlsOpen: (open) => { this.devControlsOpen = open; }
    };
  }
}
