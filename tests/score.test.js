import assert from 'node:assert/strict';
import test from 'node:test';
import { completedPuzzles, pointsForOutcome, recordBestScore, sanitizeScores, totalScore } from '../score.js';

test('poängen är generösa och positiva', () => {
  assert.equal(pointsForOutcome('solo'), 3);
  assert.equal(pointsForOutcome('hint'), 2);
  assert.equal(pointsForOutcome('solution'), 1);
  assert.equal(pointsForOutcome('okänt'), 0);
});

test('recordBestScore behåller det bästa resultatet', () => {
  let scores = recordBestScore({}, 'pussel-1', 'hint');
  assert.equal(scores['pussel-1'], 2);
  scores = recordBestScore(scores, 'pussel-1', 'solution');
  assert.equal(scores['pussel-1'], 2);
  scores = recordBestScore(scores, 'pussel-1', 'solo');
  assert.equal(scores['pussel-1'], 3);
});

test('totalScore och completedPuzzles sammanfattar resultatet', () => {
  const scores = { 'pussel-1': 3, 'pussel-2': 1 };
  assert.equal(totalScore(scores), 4);
  assert.equal(completedPuzzles(scores, ['pussel-1', 'pussel-2', 'pussel-3']), 2);
});

test('sanitizeScores filtrerar ogiltiga värden', () => {
  const scores = sanitizeScores(
    { 'pussel-1': 9, 'pussel-2': -2, 'pussel-3': '2', okänt: 3 },
    ['pussel-1', 'pussel-2', 'pussel-3']
  );
  assert.deepEqual(scores, { 'pussel-1': 3, 'pussel-2': 0, 'pussel-3': 2 });
  assert.deepEqual(sanitizeScores([], ['pussel-1']), {});
});
