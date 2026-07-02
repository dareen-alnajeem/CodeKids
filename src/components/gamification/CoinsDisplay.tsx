import { motion } from 'framer-motion';

interface CoinsDisplayProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  showAnimation?: boolean;
  className?: string;
}

export function CoinsDisplay({ amount, size = 'md', showAnimation = false, className = '' }: CoinsDisplayProps) {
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

  return (
    <motion.div
      initial={showAnimation ? { scale: 0 } : {}}
      animate={showAnimation ? { scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-100 to-amber-100 dark:from-yellow-900/50 dark:to-amber-900/50 text-yellow-700 dark:text-yellow-300 font-bold ${sizeClasses[size]} ${className}`}
    >
      <span className={iconSizes[size]}>🪙</span>
      <span>{amount.toLocaleString()}</span>
    </motion.div>
  );
}
