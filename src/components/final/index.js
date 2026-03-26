/** Финальный раунд */

import { renderNoFinalPlayers } from './noPlayers.js';
import { renderFinalIntro } from './intro.js';
import { renderFinalBetting } from './betting.js';
import { renderFinalPlaying } from './playing.js';
import { renderFinalResults } from './results.js';

export function renderFinal(state, callbacks) {
  const finalPlayers = state.players.filter(p => p.score > 0);
  
  if (finalPlayers.length === 0) {
    return renderNoFinalPlayers(state, callbacks);
  }
  
  if (!state.questionState) {
    state.questionState = {
      phase: 'intro', // intro (вступление), betting (ставки), playing (игра), results (результаты)
      currentPlayerIndex: 0,
      bets: {},
      answers: {},
      timeRemaining: 60
    };
  }
  
  const qs = state.questionState;
  
  switch (qs.phase) {
    case 'intro':
      return renderFinalIntro(state, callbacks);
    case 'betting':
      return renderFinalBetting(state, callbacks);
    case 'playing':
      return renderFinalPlaying(state, callbacks);
    case 'results':
      return renderFinalResults(state, callbacks);
  }
}

export { cleanupFinal } from './shared.js';
