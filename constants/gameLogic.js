import { GRID_COLS, GRID_ROWS, PLAYERS } from '../constants/gameConfig';

export function createEmptyGrid() {
  return Array(GRID_ROWS).fill(null).map(() => Array(GRID_COLS).fill(null));
}

export function getOpponent(player) {
  return player === PLAYERS.ORANGE ? PLAYERS.PURPLE : PLAYERS.ORANGE;
}

function isRectangleBorderAllPlayer(grid, r1, c1, r2, c2, player) {
  for (let c = c1; c <= c2; c++) {
    if (grid[r1][c] !== player) return false;
    if (grid[r2][c] !== player) return false;
  }
  for (let r = r1 + 1; r < r2; r++) {
    if (grid[r][c1] !== player) return false;
    if (grid[r][c2] !== player) return false;
  }
  return true;
}

function getInsideDots(grid, r1, c1, r2, c2, opponent) {
  const inside = [];
  for (let r = r1 + 1; r < r2; r++)
    for (let c = c1 + 1; c < c2; c++)
      if (grid[r][c] === opponent)
        inside.push({ row: r, col: c });
  return inside;
}

export function findCaptures(grid, lastRow, lastCol, player) {
  const captures = [];
  const opponent = getOpponent(player);
  const seen = new Set();

  for (let r1 = 0; r1 < GRID_ROWS - 1; r1++) {
    for (let c1 = 0; c1 < GRID_COLS - 1; c1++) {
      for (let r2 = r1 + 1; r2 < GRID_ROWS; r2++) {
        for (let c2 = c1 + 1; c2 < GRID_COLS; c2++) {
          const touchesNew =
            (r1 <= lastRow && lastRow <= r2) &&
            (c1 <= lastCol && lastCol <= c2) &&
            (lastRow === r1 || lastRow === r2 || lastCol === c1 || lastCol === c2);
          if (!touchesNew) continue;
          if (!isRectangleBorderAllPlayer(grid, r1, c1, r2, c2, player)) continue;
          const inside = getInsideDots(grid, r1, c1, r2, c2, opponent);
          if (inside.length === 0) continue;
          const newDots = inside.filter(d => !seen.has(`${d.row},${d.col}`));
          if (newDots.length === 0) continue;
          newDots.forEach(d => seen.add(`${d.row},${d.col}`));
          captures.push({ r1, c1, r2, c2, dots: newDots });
        }
      }
    }
  }
  return captures;
}

export function applyCaptures(grid, captures, capturedSet) {
  const newGrid = grid.map(row => [...row]);
  const newCaptured = new Set(capturedSet);
  for (const cap of captures)
    for (const dot of cap.dots)
      newCaptured.add(`${dot.row},${dot.col}`);
  return { newGrid, newCaptured };
}

export function countScores(capturedSet, grid) {
  let orange = 0, purple = 0;
  capturedSet.forEach(key => {
    const [r, c] = key.split(',').map(Number);
    if (grid[r][c] === PLAYERS.PURPLE) orange++;
    else if (grid[r][c] === PLAYERS.ORANGE) purple++;
  });
  return { orange, purple };
}

export function isBoardFull(grid) {
  return grid.every(row => row.every(cell => cell !== null));
}

export function getWinner(scores) {
  if (scores.orange > scores.purple) return PLAYERS.ORANGE;
  if (scores.purple > scores.orange) return PLAYERS.PURPLE;
  return 'draw';
}