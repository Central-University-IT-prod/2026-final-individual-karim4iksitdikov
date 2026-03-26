/** Управление состоянием игры */

import { getPlayerKey, getPlayerColor, createGameBoard, findLowestScorePlayerIndex } from './utils.js';

export class GameState {
  constructor() {
    this.state = this.getInitialState();
  }

  getInitialState() {
    return {
      phase: 'setup',
      currentRound: 0,
      players: [],
      currentPlayerIndex: 0,
      board: [],
      currentQuestion: null,
      questionState: null,
      devMode: false,
      timer: null,
      answeredPlayers: [],
      profiles: []
    };
  }

  setupPlayers(playersOrNames) {
    // Поддержка профилей и простых имен
    this.state.players = playersOrNames.map((playerData, index) => {
      const isProfile = typeof playerData === 'object' && playerData.id;
      
      return {
        id: index,
        name: isProfile ? playerData.name : playerData,
        score: 0,
        key: getPlayerKey(index),
        color: getPlayerColor(index),
        profileId: isProfile ? playerData.id : null,
        avatar: isProfile ? (playerData.customAvatar || playerData.avatar) : null,
        customization: isProfile ? playerData.customization : null
      };
    });
    
    if (playersOrNames[0] && typeof playersOrNames[0] === 'object' && playersOrNames[0].id) {
      this.state.profiles = playersOrNames;
    }
  }

  startRound(roundNumber, questions) {
    this.state.currentRound = roundNumber;
    this.state.phase = 'round';
    this.state.board = createGameBoard(questions, roundNumber);
    
    // Определяем, кто выбирает первым
    if (roundNumber === 1) {
      this.state.currentPlayerIndex = 0;
    } else {
      // Игрок с наименьшим счетом выбирает
      this.state.currentPlayerIndex = findLowestScorePlayerIndex(this.state.players);
    }
  }

  selectQuestion(themeIndex, questionIndex) {
    const question = this.state.board[themeIndex].questions[questionIndex];
    
    if (question.played) {
      return false;
    }
    
    question.played = true;
    this.state.currentQuestion = {
      ...question,
      themeIndex,
      questionIndex
    };
    this.state.phase = 'question';
    this.state.answeredPlayers = [];
    
    return true;
  }

  addScore(playerIndex, points) {
    this.state.players[playerIndex].score += points;
  }

  subtractScore(playerIndex, points) {
    this.state.players[playerIndex].score -= points;
  }

  setScore(playerIndex, score) {
    this.state.players[playerIndex].score = score;
  }

  setQuestionState(state) {
    this.state.questionState = state;
  }

  playerBuzzed(playerIndex) {
    if (this.state.answeredPlayers.includes(playerIndex)) {
      return false;
    }
    
    this.state.answeredPlayers.push(playerIndex);
    return true;
  }

  setPhase(phase) {
    this.state.phase = phase;
  }

  endRound() {
    this.state.phase = 'roundEnd';
  }

  isRoundComplete() {
    return this.state.board.every(row =>
      row.questions.every(q => q.played)
    );
  }

  getFinalPlayers() {
    return this.state.players.filter(p => p.score > 0);
  }

  toggleDevMode() {
    this.state.devMode = !this.state.devMode;
    return this.state.devMode;
  }

  getCurrentPlayer() {
    return this.state.players[this.state.currentPlayerIndex];
  }

  setCurrentPlayer(index) {
    this.state.currentPlayerIndex = index;
  }

  getWinner() {
    let winner = this.state.players[0];
    
    this.state.players.forEach(player => {
      if (player.score > winner.score) {
        winner = player;
      }
    });
    
    return winner;
  }

  getState() {
    return this.state;
  }

  setState(state) {
    this.state = state;
  }

  reset() {
    this.state = this.getInitialState();
  }
}

export const gameState = new GameState();
