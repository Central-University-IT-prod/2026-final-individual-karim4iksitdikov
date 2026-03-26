/** Таймер обратного отсчета */

export class Timer {
  constructor(duration, onTick, onComplete) {
    this.duration = duration;
    this.remaining = duration;
    this.onTick = onTick;
    this.onComplete = onComplete;
    this.intervalId = null;
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) {
      return;
    }

    this.isRunning = true;
    this.intervalId = setInterval(() => {
      this.remaining--;
      
      if (this.onTick) {
        this.onTick(this.remaining);
      }

      if (this.remaining <= 0) {
        this.stop();
        if (this.onComplete) {
          this.onComplete();
        }
      }
    }, 1000);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  reset(duration) {
    this.stop();
    if (duration !== undefined) {
      this.duration = duration;
    }
    this.remaining = this.duration;
  }

  pause() {
    this.stop();
  }

  resume() {
    if (!this.isRunning && this.remaining > 0) {
      this.start();
    }
  }

  getRemaining() {
    return this.remaining;
  }

  isActive() {
    return this.isRunning;
  }
}
