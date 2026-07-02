import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import type { LeaderboardEntry } from '@/types';

interface LeaderboardCardProps {
  entry: LeaderboardEntry;
  highlight?: boolean;
}

export function LeaderboardCard({ entry, highlight = false }: LeaderboardCardProps) {
  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return (
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="h-10 w-10 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 flex items-center justify-center text-2xl shadow-lg"
          >
            🥇
          </motion.div>
        );
      case 2:
        return (
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center text-2xl shadow-lg">
            🥈
          </div>
        );
      case 3:
        return (
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-600 to-orange-800 flex items-center justify-center text-2xl shadow-lg">
            🥉
          </div>
        );
      default:
        return (
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center font-bold text-lg">
            {rank}
          </div>
        );
    }
  };

  const getRankBackground = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-yellow-300 dark:border-yellow-700';
      case 2:
        return 'from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 border-gray-300 dark:border-gray-700';
      case 3:
        return 'from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-amber-300 dark:border-amber-700';
      default:
        return 'bg-card border-border';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: entry.rank * 0.05 }}
      whileHover={{ scale: 1.02, x: 5 }}
      className={`flex items-center gap-4 p-4 rounded-2xl border-2 bg-gradient-to-r ${getRankBackground(entry.rank)} ${
        highlight ? 'ring-2 ring-primary ring-offset-2' : ''
      }`}
    >
      {getRankBadge(entry.rank)}

      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-2xl">
        {entry.avatar}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-bold truncate">{entry.displayName}</p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Level {entry.level}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Flame className="h-3 w-3 text-orange-500" />
            <span>{entry.streak}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
          <Trophy className="h-4 w-4" />
          <span className="font-bold">{entry.xp.toLocaleString()}</span>
        </div>
      </div>
    </motion.div>
  );
}

function Flame({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 23a7.5 7.5 0 0 1-5.138-12.963C8.204 8.774 8.5 6.483 8.5 5a1 1 0 0 1 1.79-.62c3.252 4.591 5.668 5.048 5.71 5.056a1 1 0 0 1 .898.998V23z" />
    </svg>
  );
}
