/** Управление звуком - эффекты */

import { SoundManagerCore } from './core.js';

class SoundManagerWithEffects extends SoundManagerCore {
  playChord(frequencies, duration) {
    if (!this.enabled || this.volume === 0) return;
    
    try {
      frequencies.forEach((freq, index) => {
        setTimeout(() => {
          const oscillator = this.audioContext.createOscillator();
          const gainNode = this.audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(this.audioContext.destination);
          
          oscillator.frequency.value = freq;
          oscillator.type = 'sine';
          
          const effectiveVolume = this.volume * 0.15;
          gainNode.gain.setValueAtTime(effectiveVolume, this.audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(
            0.01,
            this.audioContext.currentTime + duration * 0.5
          );
          
          oscillator.start();
          oscillator.stop(this.audioContext.currentTime + duration * 0.5);
        }, index * 50);
      });
    } catch (error) {
      console.warn('Chord playback failed:', error);
    }
  }

  playDescendingTone(startFreq, endFreq, duration) {
    if (!this.enabled || this.volume === 0) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(startFreq, this.audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        endFreq,
        this.audioContext.currentTime + duration
      );
      
      const effectiveVolume = this.volume * 0.2;
      gainNode.gain.setValueAtTime(effectiveVolume, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        this.audioContext.currentTime + duration
      );
      
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Descending tone failed:', error);
    }
  }

  playRisingTone(startFreq, endFreq, duration) {
    if (!this.enabled || this.volume === 0) return;
    
    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(startFreq, this.audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        endFreq,
        this.audioContext.currentTime + duration
      );
      
      const effectiveVolume = this.volume * 0.3;
      gainNode.gain.setValueAtTime(effectiveVolume, this.audioContext.currentTime);
      
      oscillator.start();
      oscillator.stop(this.audioContext.currentTime + duration);
    } catch (error) {
      console.warn('Rising tone failed:', error);
    }
  }

  /**
   * Воспроизведение мелодии (последовательности нот)
   */
  playMelody(frequencies, noteDuration) {
    if (!this.enabled || this.volume === 0) return;
    
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = freq;
        oscillator.type = 'sine';
        
        const effectiveVolume = this.volume * 0.3;
        gainNode.gain.setValueAtTime(effectiveVolume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
          0.01,
          this.audioContext.currentTime + noteDuration
        );
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + noteDuration);
      }, index * noteDuration * 1000);
    });
  }

  playCorrectAnswer() {
    this.playSound('correct');
  }

  playWrongAnswer() {
    this.playSound('wrong');
  }

  playBuzz() {
    this.playSound('buzz');
  }

  playTimeout() {
    this.playSound('timeout');
  }

  playSpecialQuestion() {
    this.playSound('special');
  }

  playSelect() {
    this.playSound('select');
  }

  playCoin() {
    this.playSound('coin');
  }

  playWin() {
    this.playSound('win');
  }

  playClick() {
    this.playSelect();
  }
}

export const soundManager = new SoundManagerWithEffects();
