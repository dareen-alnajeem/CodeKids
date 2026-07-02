import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

interface StreakCounterProps {
  streak: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function StreakCounter({ streak, size = 'md', className = '' }: StreakCounterProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-lg px-4 py-2',
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  const isHot = streak >= 7;
  const isVeryHot = streak >= 30;

  const gradientClass = isVeryHot
    ? 'from-red-100 to-orange-100 dark:from-red-900/50 dark:to-orange-900/50'
    : isHot
      ? 'from-orange-100 to-yellow-100 dark:from-orange-900/50 dark:to-yellow-900/50'
      : 'from-yellow-50 to-amber-50 dark:from-yellow-900/30 dark:to-amber-900/30';

  const textClass = isVeryHot
    ? 'text-red-600 dark:text-red-400'
    : isHot
      ? 'text-orange-600 dark:text-orange-400'
      : 'text-yellow-600 dark:text-yellow-400';

  return (
    <motion.div
      animate={
        isHot
          ? {
            scale: [1, 1.05, 1],
            transition: { repeat: Infinity, duration: 1.5 },
          }
          : {}
      }
      className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r ${gradientClass} ${textClass} font-bold ${sizeClasses[size]} ${className}`}
    >
      <motion.div
        animate={
          isHot
            ? { rotate: [-5, 5, -5] }
            : {}
        }
        transition={{ repeat: Infinity, duration: 0.5 }}
      >
        <Flame className={`${iconSizes[size]} ${isHot ? 'text-orange-500' : ''}`} />
      </motion.div>
      <span>{streak} day{streak !== 1 ? 's' : ''}</span>
    </motion.div>
  );
}
