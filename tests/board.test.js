import assert from 'node:assert/strict';
import test from 'node:test';
import { applyMoveToBoard, parseFen, pieceSymbol, squareToCoords } from '../board.js';

test('parseFen läser brädet med rätt pjäser', () => {
  const board = parseFen('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1');
  assert.equal(board.length, 8);
  assert.equal(board[0][6], 'k');
  assert.equal(board[1][5], 'p');
  assert.equal(board[7][0], 'R');
  assert.equal(board[7][6], 'K');
  assert.ok(board.every((row) => row.length === 8));
});

test('parseFen avvisar ogiltiga positioner', () => {
  assert.throws(() => parseFen('8/8'), /åtta rader/);
  assert.throws(() => parseFen('9/8/8/8/8/8/8/8'), /Ogiltig/);
  assert.throws(() => parseFen('7/8/8/8/8/8/8/8'), /åtta rutor/);
});

test('squareToCoords översätter rutor', () => {
  assert.deepEqual(squareToCoords('a1'), [7, 0]);
  assert.deepEqual(squareToCoords('h8'), [0, 7]);
  assert.throws(() => squareToCoords('i9'), /Ogiltig ruta/);
});

test('applyMoveToBoard flyttar pjäsen till målrutan', () => {
  const board = applyMoveToBoard('6k1/8/8/8/8/8/8/R5K1 w - - 0 1', { from: 'a1', to: 'a8' });
  assert.equal(board[0][0], 'R');
  assert.equal(board[7][0], null);
});

test('applyMoveToBoard hindrar slag av egen pjäs', () => {
  assert.throws(
    () => applyMoveToBoard('8/8/8/8/8/8/8/R5K1 w - - 0 1', { from: 'a1', to: 'g1' }),
    /egen pjäs/
  );
});

test('pieceSymbol returnerar en synlig pjässymbol', () => {
  assert.equal(pieceSymbol('R'), '♜');
  assert.equal(pieceSymbol('q'), '♛');
});
