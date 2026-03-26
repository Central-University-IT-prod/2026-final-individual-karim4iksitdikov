/** Утилиты валидации */

/** Валидация имени игрока */
export function validatePlayerName(name) {
  const errors = [];
  
  if (!name || name.trim().length === 0) {
    errors.push('Имя не может быть пустым');
  }
  
  if (name.length > 20) {
    errors.push('Имя не может быть длиннее 20 символов');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/** Валидация всех имен игроков */
export function validatePlayerNames(names) {
  const errors = [];
  
  names.forEach((name, index) => {
    const validation = validatePlayerName(name);
    if (!validation.isValid) {
      errors.push(`Игрок ${index + 1}: ${validation.errors.join(', ')}`);
    }
  });
  
  // Проверка на дубликаты
  const uniqueNames = new Set(names.map(n => n.trim().toLowerCase()));
  if (uniqueNames.size !== names.length) {
    errors.push('Имена игроков должны быть уникальными');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/** Расчет расстояния Левенштейна (мера схожести строк) */
function levenshteinDistance(str1, str2) {
  const len1 = str1.length;
  const len2 = str2.length;
  const matrix = Array(len1 + 1).fill(null).map(() => Array(len2 + 1).fill(0));

  for (let i = 0; i <= len1; i++) matrix[i][0] = i;
  for (let j = 0; j <= len2; j++) matrix[0][j] = j;

  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[len1][len2];
}

/** Нормализация ответа для сравнения */
export function normalizeAnswer(answer) {
  return answer
    .toLowerCase()
    .trim()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '')
    .replace(/["'«»]/g, '')
    .replace(/\s+/g, ' ');
}

/** Проверка ответа с учетом опечаток */
export function checkAnswer(userAnswer, correctAnswer) {
  if (!userAnswer || !correctAnswer) return false;
  
  const normalized = normalizeAnswer(userAnswer);
  const correct = normalizeAnswer(correctAnswer);
  
  // Точное совпадение
  if (normalized === correct) {
    return true;
  }
  
  // Проверка на вхождение (для длинных ответов)
  if (normalized.includes(correct) || correct.includes(normalized)) {
    const longer = normalized.length > correct.length ? normalized : correct;
    const shorter = normalized.length > correct.length ? correct : normalized;
    
    // Принимаем если короткий ответ >= 70% длинного
    if (shorter.length / longer.length >= 0.7) {
      return true;
    }
  }
  
  // Допуск опечаток до 15% символов
  const distance = levenshteinDistance(normalized, correct);
  const maxLength = Math.max(normalized.length, correct.length);
  const errorRate = distance / maxLength;
  
  if (errorRate <= 0.15) {
    return true;
  }
  
  return false;
}

/** Оценка схожести (0-1) для обратной связи */
export function getAnswerSimilarity(userAnswer, correctAnswer) {
  if (!userAnswer || !correctAnswer) return 0;
  
  const normalized = normalizeAnswer(userAnswer);
  const correct = normalizeAnswer(correctAnswer);
  
  if (normalized === correct) return 1;
  
  const distance = levenshteinDistance(normalized, correct);
  const maxLength = Math.max(normalized.length, correct.length);
  
  return 1 - (distance / maxLength);
}

/** Валидация ставки */
export function validateBet(bet, min, max) {
  const errors = [];
  
  const betNum = parseInt(bet);
  
  if (isNaN(betNum)) {
    errors.push('Ставка должна быть числом');
  }
  
  if (betNum < min) {
    errors.push(`Минимальная ставка: ${min}`);
  }
  
  if (betNum > max) {
    errors.push(`Максимальная ставка: ${max}`);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}
