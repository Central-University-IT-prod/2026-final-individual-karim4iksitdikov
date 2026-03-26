/** Точка входа в приложение */

import './styles/main.css';
import './styles/profiles.css';
import { GameApp } from './app/GameApp.js';

document.addEventListener('DOMContentLoaded', () => {
  new GameApp();
});

