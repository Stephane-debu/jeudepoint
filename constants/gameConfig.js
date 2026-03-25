export const GRID_COLS = 18;
export const GRID_ROWS = 24;
export const CELL_SIZE = 36;
export const DOT_RADIUS = 7;

export const GAME_MODES = {
  LOCAL: 'local',
  BOT_EASY: 'bot_easy',
  BOT_NORMAL: 'bot_normal',
  BOT_HARD: 'bot_hard',
};

export const PLAYERS = {
  ORANGE: 'orange',
  PURPLE: 'purple',
};

// Nouvelle palette Dark avec Orange et Violet
export const COLORS = {
  orange: {
    dot: '#F97316', // Orange vif
    dotLight: '#FDBA74',
    capture: 'rgba(249,115,22,0.2)',
    border: '#EA580C',
    text: '#F97316',
    glow: 'rgba(249,115,22,0.4)',
    gradient: ['#F97316', '#EA580C'],
  },
  purple: {
    dot: '#A855F7', // Violet
    dotLight: '#C084FC',
    capture: 'rgba(168,85,247,0.2)',
    border: '#9333EA',
    text: '#A855F7',
    glow: 'rgba(168,85,247,0.4)',
    gradient: ['#A855F7', '#9333EA'],
  },
  grid: '#4B5563',
  gridBg: '#1F2937',
  paper: '#1F2937',
  ink: '#F9FAFB',
  shadow: 'rgba(0,0,0,0.3)',
};

export const THEME = {
  bg: '#111827', // Fond sombre
  paper: '#1F2937',
  ink: '#F9FAFB',
  inkLight: '#9CA3AF',
  inkFaint: '#374151',
  accent: '#F97316',
  white: '#FFFFFF',
  shadow: 'rgba(0,0,0,0.5)',
  gradient: {
    start: '#111827',
    end: '#1F2937',
  }
};

export const ANIMATION = {
  SPRING_CONFIG: {
    damping: 12,
    mass: 0.8,
    stiffness: 180,
  },
  DURATION: {
    SHORT: 200,
    MEDIUM: 400,
    LONG: 600,
  },
};