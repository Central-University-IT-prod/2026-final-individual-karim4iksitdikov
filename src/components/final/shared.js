/** Вспомогательные утилиты для финала */

import { Timer } from '../../utils/timer.js';

let finalTimer = null;
let recognition = null;

export function getTimer() {
  return finalTimer;
}

export function setTimer(timer) {
  finalTimer = timer;
}

export function clearTimer() {
  if (finalTimer) {
    finalTimer.stop();
    finalTimer = null;
  }
}

export function getRecognition() {
  return recognition;
}

export function setRecognition(rec) {
  recognition = rec;
}

export function clearRecognition() {
  if (recognition) {
    recognition.stop();
    recognition = null;
  }
}

export function cleanupFinal() {
  clearTimer();
  clearRecognition();
}
