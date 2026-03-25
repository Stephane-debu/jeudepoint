import { GRID_COLS, GRID_ROWS, PLAYERS } from '../constants/gameConfig';
import { findCaptures } from '../constants/gameLogic';

export function getBotMove(grid, difficulty) {
  const empty = getEmptyCells(grid);
  if (empty.length === 0) return null;
  if (difficulty === 'easy') return easyMove(empty);
  if (difficulty === 'normal') return normalMove(grid, empty);
  return hardMove(grid, empty);
}

function getEmptyCells(grid) {
  const cells = [];
  for (let r = 0; r < GRID_ROWS; r++)
    for (let c = 0; c < GRID_COLS; c++)
      if (!grid[r][c]) cells.push({ row: r, col: c });
  return cells;
}

function easyMove(empty) {
  return empty[Math.floor(Math.random() * empty.length)];
}

function simulatePlace(grid, row, col, player) {
  const copy = grid.map(r => [...r]);
  copy[row][col] = player;
  return copy;
}

function getBorderCells(r1, c1, r2, c2) {
  const cells = [];
  for (let c = c1; c <= c2; c++) {
    cells.push({ row: r1, col: c });
    if (r2 !== r1) cells.push({ row: r2, col: c });
  }
  for (let r = r1 + 1; r < r2; r++) {
    cells.push({ row: r, col: c1 });
    if (c2 !== c1) cells.push({ row: r, col: c2 });
  }
  return cells;
}

// Trouve tous les rectangles à N cases manquantes autour de points adverses
function findRectanglesWithMissing(grid, bot, opponent, maxMissing) {
  const results = [];

  for (let r1 = 0; r1 < GRID_ROWS - 1; r1++) {
    for (let c1 = 0; c1 < GRID_COLS - 1; c1++) {
      for (let r2 = r1 + 1; r2 < GRID_ROWS; r2++) {
        for (let c2 = c1 + 1; c2 < GRID_COLS; c2++) {

          // Doit avoir au moins 1 point adverse à l'intérieur
          let insideOpponent = 0;
          for (let r = r1 + 1; r < r2; r++)
            for (let c = c1 + 1; c < c2; c++)
              if (grid[r][c] === opponent) insideOpponent++;
          if (insideOpponent === 0) continue;

          // Analyser le bord
          const border = getBorderCells(r1, c1, r2, c2);
          const missing = [];
          let valid = true;

          for (const { row, col } of border) {
            const cell = grid[row][col];
            if (cell === opponent) { valid = false; break; }
            if (cell === null) missing.push({ row, col });
          }

          if (!valid) continue;
          if (missing.length > 0 && missing.length <= maxMissing) {
            results.push({ missing, count: insideOpponent, r1, c1, r2, c2 });
          }
        }
      }
    }
  }

  results.sort((a, b) => b.count - a.count);
  return results;
}

function normalMove(grid, empty) {
  const bot = PLAYERS.PURPLE;
  const human = PLAYERS.ORANGE;

  // 1. Capturer (1 case manquante)
  const attacks = findRectanglesWithMissing(grid, bot, human, 1);
  if (attacks.length > 0) return attacks[0].missing[0];

  // 2. Bloquer capture humaine imminente
  const humanAttacks = findRectanglesWithMissing(grid, human, bot, 1);
  if (humanAttacks.length > 0) return humanAttacks[0].missing[0];

  // 3. Adjacent à ses propres dots
  const adjacent = empty.filter(c => hasNeighbor(grid, c.row, c.col, bot));
  if (adjacent.length > 0) return adjacent[Math.floor(Math.random() * adjacent.length)];

  return easyMove(empty);
}

function hardMove(grid, empty) {
  const bot = PLAYERS.PURPLE;
  const human = PLAYERS.ORANGE;

  // PRIORITÉ 1 — Capturer immédiatement (1 case manquante), max points
  const attacks = findRectanglesWithMissing(grid, bot, human, 1);
  if (attacks.length > 0) return attacks[0].missing[0];

  // PRIORITÉ 2 — Bloquer la plus grande menace humaine
  const humanAttacks = findRectanglesWithMissing(grid, human, bot, 1);
  if (humanAttacks.length > 0) return humanAttacks[0].missing[0];

  // PRIORITÉ 3 — Préparer (2 cases manquantes) : choisir la case qui prépare
  // le plus de rectangles futurs avec le plus de points dedans
  const prep = findRectanglesWithMissing(grid, bot, human, 2);
  if (prep.length > 0) {
    // Scorer chaque case manquante par la somme des points qu'elle prépare
    const scored = new Map();
    for (const rect of prep) {
      for (const m of rect.missing) {
        const key = `${m.row},${m.col}`;
        scored.set(key, (scored.get(key) || 0) + rect.count);
      }
    }
    const best = empty
      .filter(c => scored.has(`${c.row},${c.col}`))
      .sort((a, b) => (scored.get(`${b.row},${b.col}`) || 0) - (scored.get(`${a.row},${a.col}`) || 0));
    if (best.length > 0) return best[0];
  }

  // PRIORITÉ 4 — Adjacent à ses propres dots
  const adjacent = empty.filter(c => hasNeighbor(grid, c.row, c.col, bot));
  if (adjacent.length > 0) return adjacent[Math.floor(Math.random() * adjacent.length)];

  return easyMove(empty);
}

function hasNeighbor(grid, row, col, player) {
  const dirs = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
  return dirs.some(([dr, dc]) => {
    const r = row + dr, c = col + dc;
    return r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS && grid[r][c] === player;
  });
}