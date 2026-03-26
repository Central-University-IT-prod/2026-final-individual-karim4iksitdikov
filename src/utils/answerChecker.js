/** Умная проверка ответов с толерантностью к опечаткам и форматированию */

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

/** Нормализация строки для сравнения */
function normalizeString(str) {
  return str
    .toLowerCase()
    .trim()

    .replace(/\s+/g, ' ')

    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '')

    .replace(/["'«»]/g, '');
}

/** Проверка правильности ответа с умным сопоставлением */
export function checkAnswer(userAnswer, correctAnswer, options = {}) {
  const {
    exactMatch = false,
    caseSensitive = false,
    typoTolerance = 0.15,
    partialMatch = false,
  } = options;

  if (!userAnswer || !correctAnswer) return false;


  const correctAnswers = Array.isArray(correctAnswer) ? correctAnswer : [correctAnswer];


  const normalizedUser = caseSensitive 
    ? userAnswer.trim() 
    : normalizeString(userAnswer);


  for (const correct of correctAnswers) {
    const normalizedCorrect = caseSensitive 
      ? correct.trim() 
      : normalizeString(correct);


    if (exactMatch) {
      if (normalizedUser === normalizedCorrect) {
        return true;
      }
      continue;
    }


    if (partialMatch) {
      if (normalizedUser.includes(normalizedCorrect) || 
          normalizedCorrect.includes(normalizedUser)) {
        return true;
      }
    }


    if (normalizedUser === normalizedCorrect) {
      return true;
    }

    // Проверка с допуском опечаток
    const distance = levenshteinDistance(normalizedUser, normalizedCorrect);
    const maxLength = Math.max(normalizedUser.length, normalizedCorrect.length);
    const errorRate = distance / maxLength;

    if (errorRate <= typoTolerance) {
      return true;
    }

    // Проверка на вхождение (для длинных ответов)
    if (maxLength > 10) {
      const longer = normalizedUser.length > normalizedCorrect.length 
        ? normalizedUser 
        : normalizedCorrect;
      const shorter = normalizedUser.length > normalizedCorrect.length 
        ? normalizedCorrect 
        : normalizedUser;
      
      if (longer.includes(shorter) && shorter.length / longer.length > 0.7) {
        return true;
      }
    }
  }

  return false;
}

/** Оценка схожести строк (0-1, где 1 = идентичны) */
export function getSimilarity(str1, str2) {
  if (!str1 || !str2) return 0;
  
  const normalized1 = normalizeString(str1);
  const normalized2 = normalizeString(str2);
  
  if (normalized1 === normalized2) return 1;
  
  const distance = levenshteinDistance(normalized1, normalized2);
  const maxLength = Math.max(normalized1.length, normalized2.length);
  
  return 1 - (distance / maxLength);
}

/** Проверка, был ли ответ достаточно близким */
export function wasAnswerClose(userAnswer, correctAnswer) {
  const similarity = getSimilarity(userAnswer, correctAnswer);
  return similarity >= 0.7;
}
