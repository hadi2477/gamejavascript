export function calculateScore(isCorrect, timeLeft) {
  return isCorrect ? 10 + Math.max(0, Math.floor(timeLeft / 10)) : 0;
}
