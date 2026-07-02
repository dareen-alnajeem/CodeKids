import { motion } from 'framer-motion';
import type { Badge } from '@/types';
import { Lock } from 'lucide-react';

interface BadgeDisplayProps {
  badge: Badge;
  earned?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  onClick?: () => void;
}

export function BadgeDisplay({
  badge,
  earned = false,
  size = 'md',
  showLabel = true,
  onClick,
}: BadgeDisplayProps) {
  const sizeClasses = {
    sm: 'h-12 w-12 text-2xl',
    md: 'h-16 w-16 text-3xl',
    lg: 'h-24 w-24 text-5xl',
  };

  const labelSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-2 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <motion.div
        initial={earned ? { scale: 0, rotate: -180 } : {}}
        animate={earned ? { scale: 1, rotate: 0 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`relative rounded-full flex items-center justify-center ${sizeClasses[size]} ${
          earned
            ? 'bg-gradient-to-br from-yellow-200 to-amber-300 dark:from-yellow-700 dark:to-amber-800 shadow-lg'
            : 'bg-gray-200 dark:bg-gray-800 opacity-50'
        }`}
        style={{
          boxShadow: earned ? `0 0 20px ${badge.color}40` : undefined,
        }}
      >
        {earned ? (
          <span className="drop-shadow-md">{badge.icon}</span>
        ) : (
          <Lock className="h-6 w-6 text-gray-400" />
        )}

        {earned && (
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-white dark:border-gray-900"
          />
        )}
      </motion.div>

      {showLabel && (
        <div className="text-center">
          <p className={`font-semibold ${labelSizes[size]} ${earned ? '' : 'text-muted-foreground'}`}>
            {badge.name}
          </p>
          {size !== 'sm' && (
            <p className="text-xs text-muted-foreground mt-0.5">{badge.description}</p>
          )}
        </div>
      )}
    </motion.div>
  );
}
