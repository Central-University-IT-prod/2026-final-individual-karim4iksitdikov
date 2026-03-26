/** Управление звуком - ядро */

export class SoundManagerCore {
  constructor() {
    this.enabled = this.loadSetting('sound_enabled', true);
    this.volume = this.loadSetting('sound_volume', 0.5);
    this.sounds = {};
    this.initSounds();
  }

  loadSetting(key, defaultValue) {
    const stored = localStorage.getItem(key);
    return stored !== null ? JSON.parse(stored) : defaultValue;
  }

  saveSetting(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  initSounds() {
    this.audioContext = null;
    
    // Определения звуков
    this.soundDefs = {
      correct: { freq: 800, duration: 0.2, type: 'sine', volume: 0.3 },
      wrong: { freq: 200, duration: 0.3, type: 'sawtooth', volume: 0.2 },
      buzz: { freq: 400, duration: 0.15, type: 'square', volume: 0.25 },
      timeout: { freq: 150, duration: 0.5, type: 'sine', volume: 0.3 },
      special: { freq: 600, duration: 0.3, type: 'triangle', volume: 0.3 },
      select: { freq: 500, duration: 0.1, type: 'sine', volume: 0.2 },
      coin: { freq: 1000, duration: 0.2, type: 'sine', volume: 0.3 },
      win: { freq: 1200, duration: 0.4, type: 'sine', volume: 0.4 },
    };
  }

  initAudioContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playSound(soundName) {
    if (!this.enabled || this.volume === 0) return;
    
    try {
      this.initAudioContext();
      
      const soundDef = this.soundDefs[soundName];
      if (!soundDef) return;
      
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.type = soundDef.type;
      oscillator.frequency.value = soundDef.freq;
      
      const effectiveVolume = this.volume * soundDef.volume;
      gainNode.gain.setValueAtTime(effectiveVolume, this.audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        this.audioContext.currentTime + soundDef.duration
      );
      
      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + soundDef.duration);
      
      // Дополнительные эффекты для некоторых звуков
      if (soundName === 'correct') {
        this.playChord([800, 1000, 1200], soundDef.duration);
      } else if (soundName === 'wrong') {
        this.playDescendingTone(200, 100, soundDef.duration);
      } else if (soundName === 'win') {
        this.playMelody([800, 1000, 1200, 1600], 0.1);
      } else if (soundName === 'coin') {
        this.playRisingTone(800, 1200, soundDef.duration);
      }
    } catch (error) {
      console.warn('Sound playback failed:', error);
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    this.saveSetting('sound_enabled', enabled);
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    this.saveSetting('sound_volume', this.volume);
  }

  getSettings() {
    return {
      enabled: this.enabled,
      volume: this.volume
    };
  }

  // Заглушки для эффектов (реализуются в подклассе)
  playChord(frequencies, duration) {}
  playDescendingTone(startFreq, endFreq, duration) {}
  playRisingTone(startFreq, endFreq, duration) {}
  playMelody(frequencies, noteDuration) {}
}
