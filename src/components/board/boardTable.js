/** Рендеринг таблицы доски */

import { i18n } from '../../utils/i18n/index.js';

export function renderBoardTable(state) {
  let headerHtml = '<div class="board-themes">';
  headerHtml += '<div class="board-theme-spacer"></div>';
  state.board.forEach(row => {
    headerHtml += `<div class="theme-header">${i18n.resolve(row.theme)}</div>`;
  });
  headerHtml += '</div>';
  
  let gridHtml = '<div class="board-grid">';
  
  for (let i = 0; i < 5; i++) {
    gridHtml += '<div class="board-row">';
    gridHtml += `<div class="price-label">${state.board[0].questions[i].price}</div>`;
    
    state.board.forEach((row, themeIndex) => {
      const question = row.questions[i];
      const cellId = `q-${themeIndex}-${i}`;
      
      if (question.played) {
        gridHtml += '<div class="question-cell played"></div>';
      } else {
        let cellClass = 'question-cell available';
        
        // Режим разработчика: подсветка специальных вопросов
        if (state.devMode) {
          if (question.type === 'cat') {
            cellClass += ' dev-cat';
          } else if (question.type === 'auction') {
            cellClass += ' dev-auction';
          }
        }
        
        gridHtml += `
          <div id="${cellId}" class="${cellClass}">
            ${question.price}
          </div>
        `;
      }
    });
    gridHtml += '</div>';
  }
  
  gridHtml += '</div>';
  
  return headerHtml + gridHtml;
}
