/** Результаты финала */

import { i18n } from '../../utils/i18n/index.js';

export function renderFinalResults(state, callbacks) {
  const container = document.getElementById('gameContainer');
  const finalPlayers = state.players.filter(p => p.score > 0);
  const qs = state.questionState;
  const question = state.currentQuestion;
  
  const themeText = i18n.resolve(question.theme);
  const questionText = i18n.resolve(question.question);
  const answerText = i18n.resolve(question.answer);
  
  finalPlayers.forEach(player => {
    const bet = qs.bets[player.id];
    const result = qs.answers[player.id];
    
    if (result.isCorrect) {
      player.finalScore = player.score + bet;
    } else {
      player.finalScore = player.score - bet;
    }
  });
  
  const winner = finalPlayers.reduce((max, p) => 
    p.finalScore > max.finalScore ? p : max
  );
  
  const html = `
    <div class="screen final-screen">
      <div class="card">
        <h2 class="text-3xl text-center mb-lg">Результаты финального раунда</h2>
        
        <div class="final-question-reveal mb-lg">
          <p class="text-xl mb-md"><strong>Вопрос:</strong></p>
          <p class="text-lg mb-md">${questionText}</p>
          <p class="text-xl" style="color: var(--color-success);">
            <strong>Правильный ответ:</strong> ${answerText}
          </p>
        </div>
        
        <div class="final-results">
          ${finalPlayers.map(player => {
            const bet = qs.bets[player.id];
            const result = qs.answers[player.id];
            
            return `
              <div class="final-result-card" style="border-left: 4px solid ${player.color};">
                <div class="player-name" style="color: ${player.color};">${player.name}</div>
                <div class="result-details">
                  <p><strong>Ставка:</strong> ${bet}</p>
                  <p><strong>Ответ:</strong> ${result.answer || '(нет ответа)'}</p>
                  <p class="${result.isCorrect ? 'text-success' : 'text-error'}">
                    ${result.isCorrect ? '✓ Правильно' : '✗ Неправильно'}
                  </p>
                  <p class="score-change">
                    ${player.score} ${result.isCorrect ? '+' : '−'} ${bet} = 
                    <strong style="font-size: var(--font-size-xl);">${player.finalScore}</strong>
                  </p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        
        <div class="winner-announcement text-center mt-lg">
          <h3 class="text-3xl mb-md">🏆 Победитель 🏆</h3>
          <p class="text-4xl" style="color: ${winner.color}; font-weight: var(--font-weight-bold);">
            ${winner.name}
          </p>
          <p class="text-2xl" style="color: var(--color-primary-light);">
            ${winner.finalScore} баллов
          </p>
        </div>
        
        <div class="text-center mt-lg">
          <button class="btn btn-primary" id="endGame">
            Завершить игру
          </button>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = html;
  
  document.getElementById('endGame').addEventListener('click', () => {
    // Обновить финальные очки в состоянии
    finalPlayers.forEach(player => {
      const actualPlayer = state.players.find(p => p.id === player.id);
      actualPlayer.score = player.finalScore;
    });
    
    callbacks.onFinalComplete();
  });
}
