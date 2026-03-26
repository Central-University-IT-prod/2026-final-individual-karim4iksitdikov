/** Синтез речи для озвучки вопросов */

class TextToSpeechManager {
  constructor() {
    this.enabled = this.loadSetting('tts_enabled', true);
    this.rate = this.loadSetting('tts_rate', 1.0);
    this.pitch = this.loadSetting('tts_pitch', 1.0);
    this.volume = this.loadSetting('tts_volume', 1.0);
    this.selectedVoice = this.loadSetting('tts_voice', null);
    this.currentUtterance = null;
    this.voices = [];
    
    // Загрузка доступных голосов
    if ('speechSynthesis' in window) {
      this.loadVoices();
      window.speechSynthesis.onvoiceschanged = () => this.loadVoices();
    }
  }

  loadSetting(key, defaultValue) {
    const stored = localStorage.getItem(key);
    return stored !== null ? JSON.parse(stored) : defaultValue;
  }

  saveSetting(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  loadVoices() {
    this.voices = window.speechSynthesis.getVoices();
    
    // Пытаемся найти русский голос по умолчанию
    if (!this.selectedVoice && this.voices.length > 0) {
      const russianVoice = this.voices.find(voice => 
        voice.lang.startsWith('ru') || voice.lang.startsWith('RU')
      );
      this.selectedVoice = russianVoice ? russianVoice.name : this.voices[0].name;
    }
  }

  getVoices() {
    return this.voices;
  }

  setVoice(voiceName) {
    this.selectedVoice = voiceName;
    this.saveSetting('tts_voice', voiceName);
  }

  setRate(rate) {
    this.rate = Math.max(0.1, Math.min(10, rate));
    this.saveSetting('tts_rate', this.rate);
  }

  setPitch(pitch) {
    this.pitch = Math.max(0, Math.min(2, pitch));
    this.saveSetting('tts_pitch', this.pitch);
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
    this.saveSetting('tts_volume', this.volume);
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    this.saveSetting('tts_enabled', enabled);
    if (!enabled) {
      this.stop();
    }
  }

  isEnabled() {
    return this.enabled;
  }

  isSupported() {
    return 'speechSynthesis' in window;
  }

  speak(text) {
    if (!this.enabled || !this.isSupported() || !text) {
      return;
    }

    // Останавливаем предыдущую озвучку
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Настройка параметров
    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;
    
    // Выбор голоса
    if (this.selectedVoice) {
      const voice = this.voices.find(v => v.name === this.selectedVoice);
      if (voice) {
        utterance.voice = voice;
      }
    }

    // Обработчики событий
    utterance.onerror = (event) => {
      console.error('Ошибка синтеза речи:', event);
      this.currentUtterance = null;
    };

    utterance.onend = () => {
      this.currentUtterance = null;
    };

    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  stop() {
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
      this.currentUtterance = null;
    }
  }

  pause() {
    if (this.isSupported() && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
  }

  resume() {
    if (this.isSupported() && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  isSpeaking() {
    return this.isSupported() && window.speechSynthesis.speaking;
  }
}

// Экспорт единственного экземпляра
export const textToSpeech = new TextToSpeechManager();
