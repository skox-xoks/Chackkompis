import { FILES, applyMoveToBoard, isWhitePiece, parseFen, pieceSymbol } from './board.js';
import { puzzles } from './puzzles.js';
import { completedPuzzles, pointsForOutcome, recordBestScore, sanitizeScores, totalScore } from './score.js';

const STORAGE_KEY = 'chackkompis-scores-v1';
const puzzleIds = puzzles.map((puzzle) => puzzle.id);
const byId = (id) => document.getElementById(id);

function loadScores() {
  try {
    return sanitizeScores(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'), puzzleIds);
  } catch {
    return {};
  }
}

const state = {
  scores: loadScores(),
  currentPuzzle: null,
  usedHint: false,
  finished: false
};

let toastTimer;

function saveScores() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.scores));
  } catch {
    showToast('Poängen kunde inte sparas i den här webbläsaren.');
  }
}

function showToast(message) {
  const toast = byId('toast');
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function renderBoard(element, source, highlights = {}, label = 'Schackbräde') {
  const board = Array.isArray(source) ? source : parseFen(source);
  element.replaceChildren();
  element.setAttribute('aria-label', label);

  board.forEach((row, rowIndex) => {
    row.forEach((piece, columnIndex) => {
      const square = `${FILES[columnIndex]}${8 - rowIndex}`;
      const cell = document.createElement('div');
      cell.className = `square ${(rowIndex + columnIndex) % 2 === 0 ? 'light' : 'dark'}`;
      cell.dataset.square = square;

      if (highlights.from === square) {
        cell.classList.add('highlight-from');
      }
      if (highlights.to === square) {
        cell.classList.add('highlight-to');
      }

      if (piece) {
        const pieceElement = document.createElement('span');
        pieceElement.className = `piece ${isWhitePiece(piece) ? 'white' : 'black'}`;
        pieceElement.textContent = pieceSymbol(piece);
        pieceElement.setAttribute('aria-hidden', 'true');
        cell.append(pieceElement);
      }

      if (columnIndex === 0) {
        const rank = document.createElement('span');
        rank.className = 'coord rank';
        rank.textContent = String(8 - rowIndex);
        rank.setAttribute('aria-hidden', 'true');
        cell.append(rank);
      }

      if (rowIndex === 7) {
        const file = document.createElement('span');
        file.className = 'coord file';
        file.textContent = FILES[columnIndex];
        file.setAttribute('aria-hidden', 'true');
        cell.append(file);
      }

      element.append(cell);
    });
  });
}

function updateScoreUI() {
  const total = totalScore(state.scores);
  const completed = completedPuzzles(state.scores, puzzleIds);
  const maximum = puzzles.length * 3;
  const message = byId('score-message');

  byId('total-score').textContent = String(total);
  byId('completed-score').textContent = String(completed);
  byId('total-puzzles').textContent = String(puzzles.length);
  byId('score-progress').setAttribute('aria-valuemax', String(maximum));
  byId('score-progress').setAttribute('aria-valuenow', String(total));
  byId('score-progress-fill').style.width = `${(total / maximum) * 100}%`;

  if (completed === 0) {
    message.textContent = 'Börja med det första pusslet och samla poäng tillsammans.';
  } else if (completed === puzzles.length) {
    message.textContent = 'Fantastiskt! Ni har löst alla pussel. Försök förbättra ert bästa resultat!';
  } else {
    message.textContent = 'Bra jobbat! Fortsätt tillsammans och försök förbättra ert bästa resultat.';
  }
}

function renderPuzzleGrid() {
  const grid = byId('puzzle-grid');
  grid.replaceChildren();

  puzzles.forEach((puzzle, index) => {
    const best = Number(state.scores[puzzle.id]) || 0;
    const card = document.createElement('article');
    card.className = 'puzzle-card';
    card.innerHTML = `
      <div class="puzzle-card-top">
        <span class="puzzle-index">PUSSEL ${String(index + 1).padStart(2, '0')}</span>
        <span class="level-badge">${puzzle.level}</span>
      </div>
      <h3>${puzzle.title}</h3>
      <p>${puzzle.setup}</p>
      <div class="puzzle-card-footer">
        <span class="best-score ${best ? 'has-score' : ''}">${best ? `⭐ Bästa: ${best} poäng` : 'Inte löst än'}</span>
        <button class="button button-secondary" type="button">Spela <span aria-hidden="true">→</span></button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', () => openPuzzle(puzzle.id));
    grid.append(card);
  });
}

function showHome() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  state.currentPuzzle = null;
  byId('puzzle-view').hidden = true;
  byId('home-view').hidden = false;
  renderPuzzleGrid();
  updateScoreUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openPuzzle(id) {
  const puzzle = puzzles.find((item) => item.id === id);
  if (!puzzle) {
    return;
  }

  state.currentPuzzle = puzzle;
  state.usedHint = false;
  state.finished = false;
  byId('home-view').hidden = true;
  byId('puzzle-view').hidden = false;
  byId('puzzle-number').textContent = `PUSSEL ${String(puzzles.indexOf(puzzle) + 1).padStart(2, '0')}`;
  byId('puzzle-title').textContent = puzzle.title;
  byId('puzzle-level').textContent = puzzle.level;
  byId('puzzle-setup').textContent = puzzle.setup;
  byId('hint-text').textContent = puzzle.hint;
  byId('hint-box').hidden = true;
  byId('result-box').hidden = true;
  byId('solution-panel').hidden = true;
  byId('solution-board').replaceChildren();
  byId('hint-button').disabled = false;
  byId('hint-button').textContent = 'Ge mig en ledtråd';
  byId('solved-button').disabled = false;
  byId('solution-button').disabled = false;
  byId('speak-button').hidden = !('speechSynthesis' in window);

  renderBoard(
    byId('puzzle-board'),
    puzzle.fen,
    {},
    `Utgångsläge för ${puzzle.title}. ${puzzle.setup}`
  );
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function revealSolution(puzzle) {
  const solvedBoard = applyMoveToBoard(puzzle.fen, puzzle.solution);
  byId('solution-san').textContent = puzzle.solution.san;
  byId('solution-text').textContent = puzzle.solution.text;
  byId('solution-explanation').textContent = puzzle.solution.explanation;
  byId('puzzle-fact').textContent = puzzle.fact;
  byId('solution-panel').hidden = false;
  renderBoard(
    byId('solution-board'),
    solvedBoard,
    { from: puzzle.solution.from, to: puzzle.solution.to },
    `Lösningen ${puzzle.solution.san}. ${puzzle.solution.text}`
  );
}

function finishPuzzle(outcome) {
  if (state.finished || !state.currentPuzzle) {
    return;
  }

  state.finished = true;
  const puzzle = state.currentPuzzle;
  const earned = pointsForOutcome(outcome);
  state.scores = recordBestScore(state.scores, puzzle.id, outcome);
  saveScores();
  updateScoreUI();

  const titles = {
    solo: 'Fantastiskt löst! 🎉',
    hint: 'Bra jobbat med ledtråden! 🌟',
    solution: 'Nu kan ni lösningen! 💪'
  };
  byId('result-title').textContent = titles[outcome];
  byId('result-text').textContent = `${earned} poäng för det här försöket. Ditt bästa resultat för pusslet är ${state.scores[puzzle.id]} poäng.`;
  byId('result-box').className = `result-box result-${outcome}`;
  byId('result-box').hidden = false;
  byId('solved-button').disabled = true;
  byId('hint-button').disabled = true;
  byId('solution-button').disabled = true;
  revealSolution(puzzle);
  showToast(`+${earned} poäng!`);
}

function showHint() {
  if (state.finished || !state.currentPuzzle) {
    return;
  }
  state.usedHint = true;
  byId('hint-box').hidden = false;
  byId('hint-button').disabled = true;
  byId('hint-button').textContent = 'Ledtråd visad';
}

function speakInstructions() {
  if (!state.currentPuzzle || !('speechSynthesis' in window)) {
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(
    `${state.currentPuzzle.title}. ${state.currentPuzzle.setup} Hitta matt på ett drag.`
  );
  utterance.lang = 'sv-SE';
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

byId('brand-link').addEventListener('click', (event) => {
  event.preventDefault();
  showHome();
});
byId('back-button').addEventListener('click', showHome);
byId('solved-button').addEventListener('click', () => finishPuzzle(state.usedHint ? 'hint' : 'solo'));
byId('hint-button').addEventListener('click', showHint);
byId('solution-button').addEventListener('click', () => finishPuzzle('solution'));
byId('speak-button').addEventListener('click', speakInstructions);
byId('next-puzzle').addEventListener('click', () => {
  const index = puzzles.findIndex((puzzle) => puzzle.id === state.currentPuzzle?.id);
  openPuzzle(puzzles[(index + 1) % puzzles.length].id);
});
byId('reset-score').addEventListener('click', () => {
  if (window.confirm('Vill du nollställa alla poäng och lösta pussel?')) {
    state.scores = {};
    saveScores();
    showHome();
    showToast('Alla poäng är nollställda.');
  }
});

renderPuzzleGrid();
updateScoreUI();
