/** Компонент настройки игры */

import { validatePlayerNames } from '../utils/validation.js';
import { i18n } from '../utils/i18n/index.js';

export function renderSetup(onStart) {
  const container = document.getElementById('gameContainer');
  
  const html = `
    <div class="screen setup-screen">
      <div class="card" style="max-width: 600px; margin: 0 auto;">
        <h2 class="text-2xl text-center mb-lg">${i18n.t('setupTitle')}</h2>
        
        <form id="setupForm">
          <div class="input-group mb-md">
            <label for="player1">
              ${i18n.t('player')} 1 (${i18n.t('key')}: <kbd>1</kbd>)
            </label>
            <input 
              type="text" 
              id="player1" 
              maxlength="20" 
              required 
              placeholder="${i18n.t('enterName')}"
            />
          </div>
          
          <div class="input-group mb-md">
            <label for="player2">
              ${i18n.t('player')} 2 (${i18n.t('key')}: <kbd>2</kbd>)
            </label>
            <input 
              type="text" 
              id="player2" 
              maxlength="20" 
              required 
              placeholder="${i18n.t('enterName')}"
            />
          </div>
          
          <div class="input-group mb-lg">
            <label for="player3">
              ${i18n.t('player')} 3 (${i18n.t('key')}: <kbd>3</kbd>)
            </label>
            <input 
              type="text" 
              id="player3" 
              maxlength="20" 
              required 
              placeholder="${i18n.t('enterName')}"
            />
          </div>
          
          <div id="setupError" class="input-error hidden"></div>
          
          <button type="submit" class="btn btn-primary" style="width: 100%;">
            ${i18n.t('startGame')}
          </button>
        </form>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  const form = document.getElementById('setupForm');
  const errorEl = document.getElementById('setupError');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const player1 = document.getElementById('player1').value.trim();
    const player2 = document.getElementById('player2').value.trim();
    const player3 = document.getElementById('player3').value.trim();
    
    const validation = validatePlayerNames([player1, player2, player3]);
    
    if (!validation.isValid) {
      errorEl.textContent = validation.errors.join('. ');
      errorEl.classList.remove('hidden');
      return;
    }
    
    errorEl.classList.add('hidden');
    onStart([player1, player2, player3]);
  });
}
