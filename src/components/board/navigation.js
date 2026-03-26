/** Клавиатурная навигация по доске */

let selectedCell = { theme: 0, question: 0 };
let keyboardNavigationHandler = null;

export function findFirstAvailable(state) {
  for (let t = 0; t < state.board.length; t++) {
    for (let q = 0; q < state.board[t].questions.length; q++) {
      if (!state.board[t].questions[q].played) {
        selectedCell = { theme: t, question: q };
        return;
      }
    }
  }
}

export function updateSelectedCell() {
  document.querySelectorAll('.question-cell.selected').forEach(cell => {
    cell.classList.remove('selected');
  });
  
  const cell = document.getElementById(`q-${selectedCell.theme}-${selectedCell.question}`);
  if (cell && !cell.classList.contains('played')) {
    cell.classList.add('selected');
  }
}

export function setupKeyboardNavigation(state, onQuestionSelect) {
  if (keyboardNavigationHandler) {
    document.removeEventListener('keydown', keyboardNavigationHandler);
  }
  
  keyboardNavigationHandler = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveSelection(state, 'right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveSelection(state, 'left');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveSelection(state, 'down');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveSelection(state, 'up');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const question = state.board[selectedCell.theme]?.questions[selectedCell.question];
      if (question && !question.played) {
        onQuestionSelect(selectedCell.theme, selectedCell.question);
      }
    }
  };
  
  document.addEventListener('keydown', keyboardNavigationHandler);
}

function moveSelection(state, direction) {
  const maxThemes = state.board.length;
  const maxQuestions = 5;
  
  let newTheme = selectedCell.theme;
  let newQuestion = selectedCell.question;
  
  switch (direction) {
    case 'right':
      newTheme = (newTheme + 1) % maxThemes;
      break;
    case 'left':
      newTheme = (newTheme - 1 + maxThemes) % maxThemes;
      break;
    case 'down':
      newQuestion = (newQuestion + 1) % maxQuestions;
      break;
    case 'up':
      newQuestion = (newQuestion - 1 + maxQuestions) % maxQuestions;
      break;
  }
  
  // Проверяем, что новая позиция доступна (не играна)
  const question = state.board[newTheme]?.questions[newQuestion];
  if (question && !question.played) {
    selectedCell = { theme: newTheme, question: newQuestion };
    updateSelectedCell();
  } else {
    // Пытаемся найти следующий доступный вопрос
    let attempts = 0;
    while (attempts < maxThemes * maxQuestions) {
      if (direction === 'right' || direction === 'left') {
        newTheme = direction === 'right' 
          ? (newTheme + 1) % maxThemes 
          : (newTheme - 1 + maxThemes) % maxThemes;
      } else {
        newQuestion = direction === 'down'
          ? (newQuestion + 1) % maxQuestions
          : (newQuestion - 1 + maxQuestions) % maxQuestions;
      }
      
      const nextQuestion = state.board[newTheme]?.questions[newQuestion];
      if (nextQuestion && !nextQuestion.played) {
        selectedCell = { theme: newTheme, question: newQuestion };
        updateSelectedCell();
        return;
      }
      
      attempts++;
    }
  }
}

export function cleanupBoardNavigation() {
  if (keyboardNavigationHandler) {
    document.removeEventListener('keydown', keyboardNavigationHandler);
    keyboardNavigationHandler = null;
  }
}
