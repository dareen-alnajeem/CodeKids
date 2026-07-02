import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  color: string;
  trend?: { value: number; positive: boolean };
  className?: string;
}

export function StatCard({ icon, label, value, color, trend, className = '' }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className={`relative overflow-hidden rounded-2xl bg-card border-2 p-6 ${className}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mt-1"
          >
            {typeof value === 'number' ? value.toLocaleString() : value}
          </motion.p>
          {trend && (
            <p
              className={`text-sm mt-1 ${trend.positive ? 'text-green-500' : 'text-red-500'}`}
            >
              {trend.positive ? '+' : ''}{trend.value}%
            </p>
          )}
        </div>
        <motion.div
          whileHover={{ rotate: 10 }}
          className="h-12 w-12 rounded-xl flex items-center justify-center"
          style={{ background: `${color}20` }}
        >
          <div style={{ color }}>{icon}</div>
        </motion.div>
      </div>

      {/* Decorative gradient */}
      <div
        className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full opacity-30 blur-2xl"
        style={{ background: color }}
      />
    </motion.div>
  );
}
