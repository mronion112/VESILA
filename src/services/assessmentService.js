export function evaluateAssessment(score, threshold) {
  const result = Number(score) || 0
  return { score: result, passed: result >= Number(threshold || 0) }
}
