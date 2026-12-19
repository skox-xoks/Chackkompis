export const OUTCOME_POINTS = Object.freeze({
  solo: 3,
  hint: 2,
  solution: 1
});

export function pointsForOutcome(outcome) {
  return OUTCOME_POINTS[outcome] ?? 0;
}

export function recordBestScore(scores, puzzleId, outcome) {
  const points = pointsForOutcome(outcome);
  if (!puzzleId || points === 0) {
    return { ...scores };
  }

  const previousBest = Number(scores[puzzleId]) || 0;
  return {
    ...scores,
    [puzzleId]: Math.max(previousBest, points)
  };
}

export function totalScore(scores) {
  return Object.values(scores).reduce((sum, value) => sum + (Number(value) || 0), 0);
}

export function completedPuzzles(scores, puzzleIds) {
  return puzzleIds.filter((id) => (Number(scores[id]) || 0) > 0).length;
}

export function sanitizeScores(value, validIds) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  const allowed = new Set(validIds);
  const clean = {};

  for (const [id, rawPoints] of Object.entries(value)) {
    const points = Number(rawPoints);
    if (allowed.has(id) && Number.isFinite(points)) {
      clean[id] = Math.max(0, Math.min(3, Math.floor(points)));
    }
  }

  return clean;
}
