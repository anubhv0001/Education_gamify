export function evaluateScore({ correctCount, total, difficulty = "medium" }) {
  if (!total) return 0;
  const pct = (correctCount / total) * 100;
  const multiplier = difficulty === "hard" ? 1.4 : difficulty === "easy" ? 0.9 : 1.0;
  
  return Math.round(pct * multiplier);
}
