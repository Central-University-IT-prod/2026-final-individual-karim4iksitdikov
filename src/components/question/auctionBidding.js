/** Фаза торгов для аукциона */

import { validateBet } from '../../utils/validation.js';
import { i18n } from '../../utils/i18n/index.js';
import { renderPlayerScores } from './shared.js';

export function renderBiddingPhase(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const question = state.currentQuestion;
  const qs = state.questionState;
  const currentBidder = state.players[qs.currentBidder];
  const minBid = qs.highestBid + 100;
  const maxBid = currentBidder.score;
  
  const html = `
    <div class="screen question-screen">
      ${renderPlayerScores(state)}
      
      <div class="card text-center">
        <h2 class="text-2xl mb-lg" style="color: var(--color-info);">⚖️ Аукцион!</h2>
        <p class="text-xl mb-md">Номинал вопроса: <strong>${question.price}</strong></p>
        <p class="text-lg mb-lg">
          Текущая ставка: <strong>${qs.highestBid}</strong>
          ${qs.highestBidder !== null ? `(${state.players[qs.highestBidder].name})` : ''}
        </p>
        
        <div class="current-answerer" style="border-left: 4px solid ${currentBidder.color};">
          <p class="answerer-name" style="color: ${currentBidder.color};">
            ${currentBidder.name}
          </p>
          <p class="text-sm">Ваш счет: ${currentBidder.score}</p>
        </div>
        
        ${maxBid >= minBid ? renderBiddingForm(minBid, maxBid) : renderPassOnly()}
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  setupBiddingHandlers(state, callbacks);
}

function renderBiddingForm(minBid, maxBid) {
  return `
    <div style="max-width: 400px; margin: 0 auto;">
      <div class="input-group mb-md">
        <label>Ваша ставка (${minBid} - ${maxBid}):</label>
        <input 
          type="number" 
          id="bidAmount" 
          class="answer-input"
          min="${minBid}"
          max="${maxBid}"
          value="${minBid}"
        />
      </div>
      
      <div id="bidError" class="input-error hidden"></div>
      
      <div class="answer-buttons">
        <button class="btn btn-primary" id="placeBid">Сделать ставку</button>
        <button class="btn btn-secondary" id="allIn">Ва-банк (${maxBid})</button>
        <button class="btn btn-danger" id="passBid">Пас</button>
      </div>
    </div>
  `;
}

function renderPassOnly() {
  return `
    <p class="text-lg mb-md">Недостаточно баллов для повышения ставки</p>
    <button class="btn btn-danger" id="passBid">Пас</button>
  `;
}

function setupBiddingHandlers(state, callbacks) {
  const qs = state.questionState;
  const placeBidBtn = document.getElementById('placeBid');
  const allInBtn = document.getElementById('allIn');
  const passBidBtn = document.getElementById('passBid');
  const errorEl = document.getElementById('bidError');
  
  if (placeBidBtn) {
    placeBidBtn.addEventListener('click', () => {
      const bid = parseInt(document.getElementById('bidAmount').value);
      const currentBidder = state.players[qs.currentBidder];
      const minBid = qs.highestBid + 100;
      
      const validation = validateBet(bid, minBid, currentBidder.score);
      
      if (!validation.isValid) {
        errorEl.textContent = validation.errors.join('. ');
        errorEl.classList.remove('hidden');
        return;
      }
      
      callbacks.onAuctionBid(bid, false);
    });
  }
  
  if (allInBtn) {
    allInBtn.addEventListener('click', () => {
      const bid = state.players[qs.currentBidder].score;
      callbacks.onAuctionBid(bid, true);
    });
  }
  
  if (passBidBtn) {
    passBidBtn.addEventListener('click', () => {
      callbacks.onAuctionPass();
    });
  }
}
