import { useState, useCallback, useEffect, useRef } from 'react';
import {
  createEmptyGrid,
  getOpponent,
  findCaptures,
  applyCaptures,
  countScores,
  isBoardFull,
  getWinner,
} from '../constants/gameLogic';
import { PLAYERS, GAME_MODES } from '../constants/gameConfig';
import { getBotMove } from '../constants/botAI';

export default function useGameState(mode) {
  const [grid, setGrid] = useState(createEmptyGrid);
  const [currentPlayer, setCurrentPlayer] = useState(PLAYERS.ORANGE);
  const [capturedSet, setCapturedSet] = useState(new Set());
  const [captures, setCaptures] = useState([]);
  const [scores, setScores] = useState({ orange: 0, purple: 0 });
  const [winner, setWinner] = useState(null);
  const [botThinking, setBotThinking] = useState(false);

  const isBot = mode === GAME_MODES.BOT_EASY || mode === GAME_MODES.BOT_NORMAL || mode === GAME_MODES.BOT_HARD;
  const botDifficulty = mode === GAME_MODES.BOT_EASY ? 'easy' : mode === GAME_MODES.BOT_NORMAL ? 'normal' : 'hard';

  const stateRef = useRef({});
  stateRef.current = { grid, currentPlayer, capturedSet, captures, winner };

  const applyMove = useCallback((row, col, player, snap) => {
    const newGrid = snap.grid.map(r => [...r]);
    newGrid[row][col] = player;
    const found = findCaptures(newGrid, row, col, player);
    const newRects = found.map(cap => ({ ...cap, player }));
    const { newGrid: g2, newCaptured } = applyCaptures(newGrid, found, snap.capturedSet);
    const newScores = countScores(newCaptured, g2);
    const allCaptures = [...snap.captures, ...newRects];
    setGrid(g2);
    setCapturedSet(newCaptured);
    setCaptures(allCaptures);
    setScores(newScores);
    if (isBoardFull(g2)) {
      setWinner(getWinner(newScores));
    } else {
      setCurrentPlayer(getOpponent(player));
    }
  }, []);

  const handleCellPress = useCallback((row, col) => {
    const { grid: g, currentPlayer: cp, capturedSet: cs, captures: caps, winner: w } = stateRef.current;
    if (g[row][col] || w) return;
    if (isBot && cp === PLAYERS.PURPLE) return;
    applyMove(row, col, cp, { grid: g, capturedSet: cs, captures: caps });
  }, [applyMove, isBot]);

  useEffect(() => {
    if (!isBot || currentPlayer !== PLAYERS.PURPLE || winner) return;
    setBotThinking(true);
    const delay = botDifficulty === 'easy' ? 700 : botDifficulty === 'normal' ? 1000 : 1300;
    const timeout = setTimeout(() => {
      const { grid: g, capturedSet: cs, captures: caps } = stateRef.current;
      const move = getBotMove(g, botDifficulty);
      if (move) applyMove(move.row, move.col, PLAYERS.PURPLE, { grid: g, capturedSet: cs, captures: caps });
      setBotThinking(false);
    }, delay);
    return () => clearTimeout(timeout);
  }, [currentPlayer, winner, isBot, botDifficulty, applyMove]);

  const reset = useCallback(() => {
    setGrid(createEmptyGrid());
    setCurrentPlayer(PLAYERS.ORANGE);
    setCapturedSet(new Set());
    setCaptures([]);
    setScores({ orange: 0, purple: 0 });
    setWinner(null);
    setBotThinking(false);
  }, []);

  return { grid, currentPlayer, capturedSet, captures, scores, winner, botThinking, isBot, handleCellPress, reset };
}