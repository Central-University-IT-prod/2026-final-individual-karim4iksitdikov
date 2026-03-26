/** Экран завершения игры */

import { profileManager } from '../game/profiles/index.js';
import { storage } from '../game/storage.js';

export function renderGameEnd(gameState, handlers) {
  const container = document.getElementById('gameContainer');
  const state = gameState.getState();
  const winner = gameState.getWinner();
  
  const sortedPlayers = [...state.players].sort((a, b) => b.score - a.score);
  
  const playerProfiles = sortedPlayers.map(player => {
    if (player.profileId) {
      return profileManager.getProfile(player.profileId);
    }
    return null;
  });
  
  const html = `
    <div class="screen game-end-screen">
      <div class="card text-center">
        <h2 class="text-4xl mb-lg">🎉 Игра окончена! 🎉</h2>
        
        <div class="winner-announcement mb-lg">
          <h3 class="text-3xl mb-md">Победитель</h3>
          <p class="text-4xl" style="color: ${winner.color}; font-weight: var(--font-weight-bold);">
            ${winner.name}
          </p>
          <p class="text-2xl" style="color: var(--color-primary-light);">
            ${winner.score} баллов
          </p>
          ${winner.profileId ? `
            <div class="coins-award">
              <div class="coins-animation">+100 🪙</div>
              <p class="text-lg" style="color: var(--color-success);">
                Награда за победу!
              </p>
            </div>
          ` : ''}
        </div>
        
        <h3 class="text-2xl mb-md">Итоговые результаты</h3>
        <div class="player-scores">
          ${sortedPlayers.map((player, index) => {
            const profile = playerProfiles[index];
            return `
              <div class="player-score-card" style="border-left: 4px solid ${player.color};">
                <div style="font-size: var(--font-size-2xl); margin-bottom: var(--spacing-sm);">
                  ${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : ''}
                </div>
                <div class="player-name">${player.name}</div>
                <div class="player-score">${player.score} баллов</div>
                ${profile ? `
                  <div class="player-coins">🪙 ${profile.coins} монет</div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
        
        <div class="mt-lg">
          <button class="btn btn-primary" id="newGame">
            Новая игра
          </button>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('newGame').addEventListener('click', () => {
    storage.clearState();
    gameState.reset();
    handlers.startSetup();
  });
}
