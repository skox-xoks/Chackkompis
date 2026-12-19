import assert from 'node:assert/strict';
import test from 'node:test';
import { applyMoveToBoard, parseFen, squareToCoords } from '../board.js';
import { puzzles } from '../puzzles.js';

test('pusslen har unika id', () => {
  assert.equal(new Set(puzzles.map((puzzle) => puzzle.id)).size, puzzles.length);
});

test('varje pussel har en giltig position med en kung per sida', () => {
  for (const puzzle of puzzles) {
    const pieces = parseFen(puzzle.fen).flat().filter(Boolean);
    assert.equal(pieces.filter((piece) => piece === 'K').length, 1, puzzle.id);
    assert.equal(pieces.filter((piece) => piece === 'k').length, 1, puzzle.id);
  }
});

test('varje lösning flyttar rätt pjäs och anger matt', () => {
  for (const puzzle of puzzles) {
    const before = parseFen(puzzle.fen);
    const [fromRow, fromColumn] = squareToCoords(puzzle.solution.from);
    const [toRow, toColumn] = squareToCoords(puzzle.solution.to);
    const piece = before[fromRow][fromColumn];
    const after = applyMoveToBoard(puzzle.fen, puzzle.solution);

    assert.ok(piece, puzzle.id);
    assert.equal(after[fromRow][fromColumn], null, puzzle.id);
    assert.equal(after[toRow][toColumn], piece, puzzle.id);
    assert.match(puzzle.solution.san, /#$/, puzzle.id);
  }
});

test('varje pussel har instruktion, ledtråd och förklaring', () => {
  for (const puzzle of puzzles) {
    assert.ok(puzzle.setup.length > 20, puzzle.id);
    assert.ok(puzzle.hint.length > 20, puzzle.id);
    assert.ok(puzzle.solution.text.length > 10, puzzle.id);
    assert.ok(puzzle.solution.explanation.length > 20, puzzle.id);
    assert.ok(puzzle.fact.length > 10, puzzle.id);
  }
});
