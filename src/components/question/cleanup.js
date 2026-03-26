/** Утилиты очистки вопросов */

import { stopTimer } from './questionTimer.js';
import { cleanupKeyboardHandler } from './normalWaiting.js';
import { stopVoiceRecognition } from './voiceInputHelper.js';
import { stopSpeaking } from './shared.js';

export function cleanupQuestion() {
  stopTimer();
  cleanupKeyboardHandler();
  stopVoiceRecognition();
  stopSpeaking();
}
