/** Компонент вопроса "Кот в мешке" */

import { renderPlayerSelection } from './catSelection.js';
import { renderBetting } from './catBetting.js';
import { renderAnswering } from './catAnswering.js';

export function renderCatQuestion(state, callbacks) {
  if (!state.questionState) {
    state.questionState = {
      phase: 'selecting',
      selectedPlayer: null,
      bet: null
    };
  }
  
  const qs = state.questionState;
  
  if (qs.phase === 'selecting') {
    renderPlayerSelection(state, callbacks);
  } else if (qs.phase === 'betting') {
    renderBetting(state, callbacks);
  } else if (qs.phase === 'answering') {
    renderAnswering(state, callbacks);
  }
}
