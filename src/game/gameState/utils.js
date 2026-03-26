/** Вспомогательные функции для управления состоянием игры */

export function getPlayerKey(index) {
  const keys = ['Digit1', 'Digit2', 'Digit3'];
  return keys[index] || `Digit${index + 1}`;
}

export function getPlayerColor(index) {
  const colors = [
    'var(--color-player-1)',
    'var(--color-player-2)',
    'var(--color-player-3)',
    'var(--color-player-4)',
    'var(--color-player-5)'
  ];
  return colors[index] || 'var(--color-primary)';
}

export function createGameBoard(questions, roundNumber) {
  const priceMultiplier = roundNumber;
  const board = [];
  
  questions.forEach((theme, themeIndex) => {
    const row = {
      theme: theme.name,
      questions: theme.questions.map((q, qIndex) => ({
        id: `${themeIndex}-${qIndex}`,
        price: (qIndex + 1) * 100 * priceMultiplier,
        type: q.type,
        question: q.question,
        answer: q.answer,
        theme: q.theme || theme.name,
        played: false
      }))
    };
    board.push(row);
  });
  
  return board;
}

export function findLowestScorePlayerIndex(players) {
  let lowestIndex = 0;
  let lowestScore = players[0].score;
  
  players.forEach((player, index) => {
    if (player.score < lowestScore) {
      lowestScore = player.score;
      lowestIndex = index;
    }
  });
  
  return lowestIndex;
}
