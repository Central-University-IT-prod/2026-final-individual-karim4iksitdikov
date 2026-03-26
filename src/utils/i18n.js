
const translations = {
  ru: {
    appTitle: "Твоя Игра",
    soundSettings: "Настройки звука",
    soundEffects: "Звуковые эффекты",
    volume: "Громкость",
    testSound: "Тест звука",
    mute: "Выключить звук",
    unmute: "Включить звук",
    devMode: "Режим разработчика",
    
    confirmation: "Подтверждение",
    confirm: "Да",
    cancel: "Отмена",
    foundSavedGame: "Найдена сохраненная игра. Продолжить?",

    setupTitle: "Настройка игры",
    player: "Игрок",
    key: "клавиша",
    enterName: "Введите имя",
    startGame: "Начать игру",
    back: "Назад",
    continueGame: "Продолжить",
    savedGameFound: "Найдена сохраненная игра. Продолжить?",
    
    round: "Раунд",
    finalRound: "Финал",
    score: "Счет",
    selectsQuestion: "Выбирает вопрос",
    useArrows: "Используйте стрелки для навигации, Enter для выбора",
    completed: "завершен!",
    startRound2: "Начать раунд 2",
    goToFinal: "Перейти к финалу",
    
    timeRemaining: "Время на ответ",
    seconds: "сек",
    theme: "Тема",
    answer: "Ответ",
    pressKey: "Нажмите свою клавишу, чтобы ответить",
    answering: "Отвечает:",
    enterAnswer: "Введите ответ",
    submit: "Ответить",
    skip: "Пропустить",
    correct: "Верно",
    wrong: "Неверно",
    skipQuestionConfirm: "Вы действительно хотите пропустить вопрос? Баллы не будут начислены никому.",
    
    voiceInput: "Голосовой ввод",
    listening: "Говорите...",
    voiceError: "Ошибка распознавания",
    voiceNotSupported: "Браузер не поддерживает голосовой ввод",

    selectProfiles: "Выбор профилей",
    selectProfilesDesc: "Выберите существующие профили или создайте новые",
    availableProfiles: "Доступные профили",
    select: "Выбрать",
    createProfile: "Создать профиль",
    noProfiles: "Нет доступных профилей",
    
    finalNotAvailable: "Финальный раунд недоступен",
    noPositiveScores: "Все игроки имеют отрицательные или нулевые баллы.",
    endGame: "Завершить игру",
    finalTheme: "Тема финала",
    finalRules: "Каждый игрок сделает ставку от 1 до своего текущего счета,<br/>затем по очереди ответит на вопрос.",
    startBetting: "Начать делать ставки",
    makeBet: "Сделайте ставку",
    yourScore: "Ваш счет",
    placeBet: "Сделать ставку",
    finalQuestion: "Финальный вопрос",
    winner: "Победитель",
    playAgain: "Играть снова",
    preparing: "Готовится отвечать",
    othersTurnAway: "Остальные игроки, пожалуйста, отвернитесь!",
    readyForQuestion: "Готов отвечать"
  },
  en: {
    appTitle: "Your Game",
    soundSettings: "Sound Settings",
    soundEffects: "Sound Effects",
    volume: "Volume",
    testSound: "Test Sound",
    mute: "Mute",
    unmute: "Unmute",
    devMode: "Dev Mode",
    
    confirmation: "Confirmation",
    confirm: "Yes",
    cancel: "Cancel",
    foundSavedGame: "Saved game found. Continue?",

    setupTitle: "Game Setup",
    player: "Player",
    key: "key",
    enterName: "Enter name",
    startGame: "Start Game",
    back: "Back",
    continueGame: "Continue",
    savedGameFound: "Saved game found. Continue?",
    
    round: "Round",
    finalRound: "Final",
    score: "Score",
    selectsQuestion: "Selects question",
    useArrows: "Use arrows to navigate, Enter to select",
    completed: "completed!",
    startRound2: "Start Round 2",
    goToFinal: "Go to Final",
    
    timeRemaining: "Time Remaining",
    seconds: "sec",
    theme: "Theme",
    answer: "Answer",
    pressKey: "Press your key to answer",
    answering: "Answering:",
    enterAnswer: "Enter answer",
    submit: "Submit",
    skip: "Skip",
    correct: "Correct",
    wrong: "Wrong",
    skipQuestionConfirm: "Are you sure you want to skip this question? No points will be awarded.",
    
    voiceInput: "Voice Input",
    listening: "Listening...",
    voiceError: "Recognition Error",
    voiceNotSupported: "Browser does not support voice input",

    selectProfiles: "Select Profiles",
    selectProfilesDesc: "Select existing profiles or create new ones",
    availableProfiles: "Available Profiles",
    select: "Select",
    createProfile: "Create Profile",
    noProfiles: "No profiles available",
    
    finalNotAvailable: "Final Round Unavailable",
    noPositiveScores: "All players have zero or negative scores.",
    endGame: "End Game",
    finalTheme: "Final Theme",
    finalRules: "Each player places a bet from 1 to their current score,<br/>then answers the question in turn.",
    startBetting: "Start Betting",
    makeBet: "Place your bet",
    yourScore: "Your score",
    placeBet: "Place Bet",
    finalQuestion: "Final Question",
    winner: "Winner",
    playAgain: "Play Again",
    preparing: "Preparing to answer",
    othersTurnAway: "Other players, please look away!",
    readyForQuestion: "Ready to answer"
  }
};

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
      
      // Обновление заголовка и языка документа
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
