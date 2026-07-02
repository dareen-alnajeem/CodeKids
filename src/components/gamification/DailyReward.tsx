import { motion } from 'framer-motion';
import { Gift, Check } from 'lucide-react';
import { useState } from 'react';

interface DailyRewardProps {
  day: number;
  claimed: boolean;
  onClaim: () => void;
}

export function DailyReward({ day, claimed, onClaim }: DailyRewardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const rewards = [
    { coins: 10, xp: 20 },
    { coins: 15, xp: 25 },
    { coins: 20, xp: 30 },
    { coins: 25, xp: 35 },
    { coins: 30, xp: 40 },
    { coins: 50, xp: 50 },
    { coins: 100, xp: 100 },
  ];

  const reward = rewards[(day - 1) % 7];
  const isSpecial = day % 7 === 0;

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => !claimed && onClaim()}
      className={`relative flex flex-col items-center justify-center p-4 rounded-2xl cursor-pointer transition-all ${
        claimed
          ? 'bg-green-100 dark:bg-green-900/30'
          : isSpecial
            ? 'bg-gradient-to-br from-yellow-200 to-amber-300 dark:from-yellow-900/50 dark:to-amber-900/50'
            : 'bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30'
      } ${!claimed ? 'hover:shadow-lg' : ''}`}
    >
      {isSpecial && !claimed && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-2 -right-2"
        >
          <span className="text-2xl">⭐</span>
        </motion.div>
      )}

      <motion.div
        animate={
          !claimed && isHovered
            ? { y: [0, -5, 0] }
            : {}
        }
        transition={{ repeat: Infinity, duration: 0.5 }}
        className={`mb-2 ${claimed ? 'text-green-500' : isSpecial ? 'text-yellow-600' : 'text-blue-500'}`}
      >
        {claimed ? (
          <Check className="h-8 w-8" />
        ) : (
          <Gift className="h-8 w-8" />
        )}
      </motion.div>

      <span className={`text-sm font-bold ${claimed ? 'text-green-700 dark:text-green-400' : ''}`}>
        Day {day}
      </span>

      <div className="text-xs text-muted-foreground mt-1 space-y-0.5">
        <div className="flex items-center gap-1 justify-center">
          <span>🪙</span>
          <span>{reward.coins}</span>
        </div>
        <div className="flex items-center gap-1 justify-center">
          <span>⭐</span>
          <span>{reward.xp} XP</span>
        </div>
      </div>

      {claimed && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-green-500/20 rounded-2xl"
        >
          <Check className="h-12 w-12 text-green-500" />
        </motion.div>
      )}
    </motion.div>
  );
}
