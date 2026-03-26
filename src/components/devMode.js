/** Компонент режима разработчика */

export function renderDevControls(state, onScoreChange) {
  if (!state.devMode) {
    return '';
  }

  const html = `
    <div class="dev-controls" id="devControls">
      <h3>⚙️ Dev Controls</h3>
      
      <div class="dev-control-group">
        <label>Edit Player Scores:</label>
        ${state.players.map((player, index) => `
          <div style="margin-bottom: var(--spacing-sm);">
            <label style="color: ${player.color}; font-size: var(--font-size-xs);">
              ${player.name}
            </label>
            <input 
              type="number" 
              class="score-input" 
              data-player="${index}"
              value="${player.score}"
              step="100"
            />
          </div>
        `).join('')}
      </div>
      
      <button class="btn btn-primary btn-sm" id="applyScores">
        Apply Scores
      </button>

      <button class="btn btn-primary btn-sm" id="nextRoundDev" style="margin-top: 8px;">
        ⏩ Next Round
      </button>
      
      <button class="btn btn-secondary btn-sm" id="closeDevControls">
        Close
      </button>
    </div>
  `;

  return html;
}

export function setupDevControls(state, onScoreChange, onClose, onNextRound) {
  const applyBtn = document.getElementById('applyScores');
  const closeBtn = document.getElementById('closeDevControls');
  const nextRoundBtn = document.getElementById('nextRoundDev');

  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      const inputs = document.querySelectorAll('.score-input');
      inputs.forEach(input => {
        const playerIndex = parseInt(input.dataset.player);
        const newScore = parseInt(input.value);
        onScoreChange(playerIndex, newScore);
      });
    });
  }

  if (nextRoundBtn && onNextRound) {
    nextRoundBtn.addEventListener('click', onNextRound);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', onClose);
  }
}

export function showDevInfo(state) {
  if (!state.devMode) {
    return '';
  }

  let info = '<div class="dev-info-panel">';
  info += '<h4>Debug Info:</h4>';
  info += `<p>Phase: ${state.phase}</p>`;
  info += `<p>Round: ${state.currentRound}</p>`;
  info += `<p>Current Player: ${state.players[state.currentPlayerIndex]?.name}</p>`;
  info += '</div>';

  return info;
}
