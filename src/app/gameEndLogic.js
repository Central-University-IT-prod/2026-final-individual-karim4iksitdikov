/** Логика завершения игры */

import { cleanupFinal } from '../components/final/index.js';
import { profileManager } from '../game/profiles/index.js';
import { soundManager } from '../utils/soundManager/index.js';

export function endGame(gameState, handlers) {
  cleanupFinal();
  
  const state = gameState.getState();
  const winner = gameState.getWinner();
  
  soundManager.playWin();
  
  // Награждаем победителя монетами (100 за победу)
  if (winner.profileId) {
    profileManager.addCoins(winner.profileId, 100);
    setTimeout(() => soundManager.playCoin(), 500);
  }
  
  // Обновляем статистику всех игроков
  state.players.forEach(player => {
    if (player.profileId) {
      const isWinner = player.id === winner.id;
      profileManager.updateStats(player.profileId, isWinner, player.score);
    }
  });
  
  gameState.setPhase('gameEnd');
  handlers.saveState();
  handlers.render();
}
