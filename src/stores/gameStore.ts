import { create } from 'zustand';
import type { Game, DailyChallenge, LeaderboardEntry } from '@/types';

interface GameState {
  games: Game[];
  currentGame: Game | null;
  dailyChallenges: DailyChallenge[];
  leaderboard: LeaderboardEntry[];
  gameScore: number;
  gameStartTime: number | null;

  setCurrentGame: (game: Game | null) => void;
  startGame: () => void;
  endGame: (score: number) => { xp: number; coins: number };
  updateDailyChallenge: (id: string, completed: boolean) => void;
}

const mockGames: Game[] = [
  {
    id: '1',
    title: 'Code Blocks',
    description: 'Drag and drop code blocks to create programs!',
    type: 'drag-drop',
    icon: '🧩',
    color: '#10B981',
    difficulty: 'easy',
    xpReward: 50,
    coinReward: 25,
    played: 5420,
  },
  {
    id: '2',
    title: 'Puzzle Solver',
    description: 'Solve coding puzzles to unlock new levels!',
    type: 'code-puzzle',
    icon: '🧠',
    color: '#8B5CF6',
    difficulty: 'medium',
    xpReward: 75,
    coinReward: 35,
    played: 3200,
  },
  {
    id: '3',
    title: 'Bug Hunter',
    description: 'Find and fix bugs in the code!',
    type: 'find-bug',
    icon: '🐛',
    color: '#EF4444',
    difficulty: 'medium',
    xpReward: 80,
    coinReward: 40,
    played: 4800,
  },
  {
    id: '4',
    title: 'Memory Match',
    description: 'Match programming terms and concepts!',
    type: 'memory',
    icon: '🎴',
    color: '#F59E0B',
    difficulty: 'easy',
    xpReward: 40,
    coinReward: 20,
    played: 6100,
  },
  {
    id: '5',
    title: 'Logic Maze',
    description: 'Navigate through logic puzzles using code!',
    type: 'logic-maze',
    icon: '🌀',
    color: '#3B82F6',
    difficulty: 'hard',
    xpReward: 100,
    coinReward: 50,
    played: 2100,
  },
  {
    id: '6',
    title: 'Robot Builder',
    description: 'Build and program your own robot!',
    type: 'build-robot',
    icon: '🤖',
    color: '#EC4899',
    difficulty: 'hard',
    xpReward: 120,
    coinReward: 60,
    played: 3500,
  },
];

const mockDailyChallenges: DailyChallenge[] = [
  {
    id: '1',
    title: 'Complete 3 Lessons',
    description: 'Finish any 3 lessons today',
    type: 'lessons',
    xpReward: 100,
    coinReward: 50,
    completed: false,
    expiresAt: new Date(Date.now() + 86400000),
  },
  {
    id: '2',
    title: 'Win a Game',
    description: 'Complete any coding game',
    type: 'game',
    xpReward: 75,
    coinReward: 30,
    completed: true,
    expiresAt: new Date(Date.now() + 86400000),
  },
  {
    id: '3',
    title: 'Code Practice',
    description: 'Spend 15 minutes in the code playground',
    type: 'practice',
    xpReward: 50,
    coinReward: 25,
    completed: false,
    expiresAt: new Date(Date.now() + 86400000),
  },
];

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, userId: '1', displayName: 'CodeMaster3000', avatar: '🦊', level: 45, xp: 22500, streak: 30 },
  { rank: 2, userId: '2', displayName: 'PythonPro', avatar: '🐍', level: 42, xp: 21000, streak: 25 },
  { rank: 3, userId: '3', displayName: 'GameDevGirl', avatar: '🎮', level: 40, xp: 20000, streak: 28 },
  { rank: 4, userId: '4', displayName: 'TechWizard', avatar: '⚡', level: 38, xp: 19000, streak: 15 },
  { rank: 5, userId: '5', displayName: 'FutureCoder', avatar: '🚀', level: 36, xp: 18000, streak: 20 },
  { rank: 6, userId: '6', displayName: 'PixelMaster', avatar: '🎨', level: 35, xp: 17500, streak: 12 },
  { rank: 7, userId: '7', displayName: 'CodeNinja', avatar: '🥷', level: 33, xp: 16500, streak: 18 },
  { rank: 8, userId: '8', displayName: 'JSJunior', avatar: '💫', level: 31, xp: 15500, streak: 10 },
];

export const useGameStore = create<GameState>((set, get) => ({
  games: mockGames,
  currentGame: null,
  dailyChallenges: mockDailyChallenges,
  leaderboard: mockLeaderboard,
  gameScore: 0,
  gameStartTime: null,

  setCurrentGame: (game) => set({ currentGame: game }),

  startGame: () => {
    set({ gameScore: 0, gameStartTime: Date.now() });
  },

  endGame: (score) => {
    const { currentGame } = get();
    const xp = Math.round((currentGame?.xpReward || 0) * (score / 100));
    const coins = Math.round((currentGame?.coinReward || 0) * (score / 100));

    set({ gameScore: score, gameStartTime: null });

    return { xp, coins };
  },

  updateDailyChallenge: (id, completed) => {
    const { dailyChallenges } = get();
    set({
      dailyChallenges: dailyChallenges.map((c) =>
        c.id === id ? { ...c, completed } : c
      ),
    });
  },
}));
