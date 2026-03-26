/** Компонент вопроса-аукциона */

import { renderBiddingPhase } from './auctionBidding.js';
import { renderAnsweringPhase } from './auctionAnswering.js';

export function renderAuctionQuestion(state, callbacks) {
  if (!state.questionState) {
    state.questionState = {
      phase: 'bidding',
      currentBidder: 0,
      bids: state.players.map(() => null),
      highestBid: state.currentQuestion.price,
      highestBidder: null,
      activePlayers: state.players.map((_, i) => i),
      allIn: false
    };
  }
  
  const qs = state.questionState;
  
  if (qs.phase === 'bidding') {
    renderBiddingPhase(state, callbacks);
  } else if (qs.phase === 'answering') {
    renderAnsweringPhase(state, callbacks);
  }
}
