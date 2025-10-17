// utils/levenshtein.js
// Levenshtein Distance Algorithm for measuring string similarity

/**
 * Calculate the Levenshtein distance between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - The minimum number of edits needed to transform str1 into str2
 */
export const calculateLevenshtein = (str1, str2) => {
  const len1 = str1.length;
  const len2 = str2.length;

  // Create a 2D array for dynamic programming
  const matrix = Array(len1 + 1)
    .fill(null)
    .map(() => Array(len2 + 1).fill(0));

  // Initialize first column (deletions)
  for (let i = 0; i <= len1; i++) {
    matrix[i][0] = i;
  }

  // Initialize first row (insertions)
  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }

  // Fill the matrix
  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;

      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,      // deletion
        matrix[i][j - 1] + 1,      // insertion
        matrix[i - 1][j - 1] + cost // substitution
      );
    }
  }

  return matrix[len1][len2];
};

/**
 * Calculate similarity percentage between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Similarity percentage (0-100)
 */
export const calculateSimilarity = (str1, str2) => {
  const distance = calculateLevenshtein(str1, str2);
  const maxLen = Math.max(str1.length, str2.length);
  
  if (maxLen === 0) return 100;
  
  const similarity = ((maxLen - distance) / maxLen) * 100;
  return Math.round(similarity * 100) / 100; // Round to 2 decimal places
};

/**
 * Check if two strings are similar based on a threshold
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @param {number} threshold - Similarity threshold (0-100), default 80
 * @returns {boolean} - True if similarity >= threshold
 */
export const isSimilar = (str1, str2, threshold = 80) => {
  const similarity = calculateSimilarity(str1, str2);
  return similarity >= threshold;
};

/**
 * Get detailed comparison result
 * @param {string} userAnswer - User's answer
 * @param {string} correctAnswer - Correct answer
 * @returns {object} - Object with distance, similarity, and isCorrect
 */
export const compareAnswers = (userAnswer, correctAnswer) => {
  const normalizedUser = userAnswer.toLowerCase().trim();
  const normalizedCorrect = correctAnswer.toLowerCase().trim();
  
  const distance = calculateLevenshtein(normalizedUser, normalizedCorrect);
  const similarity = calculateSimilarity(normalizedUser, normalizedCorrect);
  const isCorrect = similarity >= 80 || normalizedUser === normalizedCorrect;
  
  return {
    distance,
    similarity,
    isCorrect,
    userAnswer: normalizedUser,
    correctAnswer: normalizedCorrect
  };
};