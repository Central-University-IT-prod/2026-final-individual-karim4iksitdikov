/** Многоязычность (i18n) */

import { translations } from './translations.js';

let currentLang = 'ru';
const listeners = [];

export const i18n = {
  get lang() {
    return currentLang;
  },
  
  setLang(lang) {
    if (translations[lang]) {
      currentLang = lang;
      this.notify();
      
      document.documentElement.lang = lang;
      if (document.querySelector('title')) {
         document.querySelector('title').textContent = lang === 'ru' ? 'Твоя Игра - Интеллектуальная викторина' : 'Your Game - Quiz';
      }
    }
  },
  
  t(key) {
    return translations[currentLang][key] || key;
  },
  
  toggle() {
    this.setLang(currentLang === 'ru' ? 'en' : 'ru');
    return currentLang;
  },
  
  subscribe(callback) {
    listeners.push(callback);
    return () => {
      const index = listeners.indexOf(listeners);
      if (index > -1) listeners.splice(index, 1);
    };
  },
  
  notify() {
    listeners.forEach(cb => cb());
  },
  
  resolve(textObj) {
    if (!textObj) return '';
    if (typeof textObj === 'string') return textObj;
    return textObj[currentLang] || textObj['ru'] || '';
  }
};
