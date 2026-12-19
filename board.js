export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

const PIECE_SYMBOLS = {
  K: '♚',
  Q: '♛',
  R: '♜',
  B: '♝',
  N: '♞',
  P: '♟'
};

export function parseFen(fen) {
  if (typeof fen !== 'string') {
    throw new TypeError('FEN måste vara en textsträng.');
  }

  const rows = fen.trim().split(/\s+/)[0].split('/');
  if (rows.length !== 8) {
    throw new Error('FEN måste innehålla åtta rader.');
  }

  return rows.map((row) => {
    const squares = Array(8).fill(null);
    let column = 0;

    for (const token of row) {
      if (/^[1-8]$/.test(token)) {
        column += Number(token);
      } else if (/^[KQRBNPkqrbnp]$/.test(token)) {
        if (column > 7) {
          throw new Error('FEN-raden är för lång.');
        }
        squares[column] = token;
        column += 1;
      } else {
        throw new Error(`Ogiltigt FEN-tecken: ${token}`);
      }
    }

    if (column !== 8) {
      throw new Error('Varje FEN-rad måste innehålla åtta rutor.');
    }

    return squares;
  });
}

export function squareToCoords(square) {
  if (!/^[a-h][1-8]$/.test(square)) {
    throw new Error(`Ogiltig ruta: ${square}`);
  }

  return [8 - Number(square[1]), FILES.indexOf(square[0])];
}

export function applyMoveToBoard(fen, move) {
  const board = parseFen(fen);
  const [fromRow, fromColumn] = squareToCoords(move.from);
  const [toRow, toColumn] = squareToCoords(move.to);
  const piece = board[fromRow][fromColumn];
  const target = board[toRow][toColumn];

  if (!piece) {
    throw new Error(`Det finns ingen pjäs på ${move.from}.`);
  }

  if (target && (target === target.toUpperCase()) === (piece === piece.toUpperCase())) {
    throw new Error(`Det är inte tillåtet att ta en egen pjäs på ${move.to}.`);
  }

  board[toRow][toColumn] = piece;
  board[fromRow][fromColumn] = null;
  return board;
}

export function pieceSymbol(piece) {
  return PIECE_SYMBOLS[piece.toUpperCase()];
}

export function isWhitePiece(piece) {
  return piece === piece.toUpperCase();
}
