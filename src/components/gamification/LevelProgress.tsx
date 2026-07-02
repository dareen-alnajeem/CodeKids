import { motion } from 'framer-motion';

interface LevelProgressProps {
  currentXP: number;
  level: number;
  xpForNextLevel?: number;
  showLabel?: boolean;
  className?: string;
}

export function LevelProgress({
  currentXP,
  level,
  xpForNextLevel = 500,
  showLabel = true,
  className = '',
}: LevelProgressProps) {
  const xpInCurrentLevel = currentXP % xpForNextLevel;
  const progress = (xpInCurrentLevel / xpForNextLevel) * 100;

  return (
    <div className={`space-y-2 ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold text-sm"
            >
              {level}
            </motion.div>
            <span className="font-semibold text-muted-foreground">Level {level}</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {xpInCurrentLevel} / {xpForNextLevel} XP
          </span>
        </div>
      )}
      <div className="h-3 w-full rounded-full bg-secondary overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 relative"
        >
          <motion.div
            animate={{
              opacity: [0.4, 1, 0.4],
              x: ['-100%', '100%'],
            }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </motion.div>
      </div>
    </div>
  );
}
