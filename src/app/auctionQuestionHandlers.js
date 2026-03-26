/** Обработчики вопросов-аукционов */

import { renderQuestion } from '../components/question/index.js';
import { cleanupQuestion } from '../components/question/index.js';

export function renderAuctionQuestion(gameState, handlers) {
  const state = gameState.getState();
  
  renderQuestion(state, {
    onAuctionBid: (bid, isAllIn) => {
      handleAuctionBid(gameState, handlers, bid, isAllIn);
    },
    onAuctionPass: () => {
      handleAuctionPass(gameState, handlers);
    },
    onAuctionAnswer: (answer, isCorrect) => {
      handleAuctionAnswer(gameState, handlers, answer, isCorrect);
    }
  });
}

function handleAuctionBid(gameState, handlers, bid, isAllIn) {
  const state = gameState.getState();
  const qs = state.questionState;
  
  qs.highestBid = bid;
  qs.highestBidder = qs.currentBidder;
  qs.bids[qs.currentBidder] = bid;
  qs.allIn = isAllIn;
  
  moveToNextBidder(gameState, handlers);
}

function handleAuctionPass(gameState, handlers) {
  const state = gameState.getState();
  const qs = state.questionState;
  
  const index = qs.activePlayers.indexOf(qs.currentBidder);
  if (index > -1) {
    qs.activePlayers.splice(index, 1);
  }
  
  if (qs.activePlayers.length <= 1) {
    if (qs.highestBidder === null) {
      // Никто не сделал ставку - первый игрок отвечает за номинал
      qs.highestBidder = 0;
      qs.highestBid = state.currentQuestion.price;
    }
    
    qs.phase = 'answering';
    gameState.setCurrentPlayer(qs.highestBidder);
    handlers.saveState();
    handlers.render();
  } else {
    moveToNextBidder(gameState, handlers);
  }
}

function moveToNextBidder(gameState, handlers) {
  const state = gameState.getState();
  const qs = state.questionState;
  
  let nextIndex = (qs.currentBidder + 1) % state.players.length;
  let iterations = 0;
  
  while (!qs.activePlayers.includes(nextIndex) && iterations < state.players.length) {
    nextIndex = (nextIndex + 1) % state.players.length;
    iterations++;
  }
  
  // Проверяем, остался ли только один игрок или был ва-банк
  if (qs.activePlayers.length <= 1 || 
      (qs.allIn && qs.activePlayers.filter(p => 
        state.players[p].score >= qs.highestBid
      ).length <= 1)) {
    qs.phase = 'answering';
    gameState.setCurrentPlayer(qs.highestBidder);
  } else {
    qs.currentBidder = nextIndex;
  }
  
  handlers.saveState();
  handlers.render();
}

function handleAuctionAnswer(gameState, handlers, answer, isCorrect) {
  const state = gameState.getState();
  const qs = state.questionState;
  const answererId = qs.highestBidder;
  const bid = qs.highestBid;

  if (isCorrect) {
    gameState.addScore(answererId, bid);
  } else {
    gameState.subtractScore(answererId, bid);
  }

  gameState.setCurrentPlayer(answererId);

  cleanupQuestion();
  
  if (gameState.isRoundComplete()) {
    gameState.endRound();
  } else {
    gameState.setPhase('round');
    gameState.setQuestionState(null);
  }
  
  handlers.saveState();
  handlers.render();
}
