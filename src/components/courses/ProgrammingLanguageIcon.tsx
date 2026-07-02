import { motion } from 'framer-motion';
import type { ProgrammingLanguage } from '@/types';

interface ProgrammingLanguageIconProps {
  language: ProgrammingLanguage;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const languageData: Record<ProgrammingLanguage, { icon: string; color: string; name: string }> = {
  scratch: { icon: '🐱', color: '#FFAB19', name: 'Scratch' },
  html: { icon: '🌐', color: '#E44D26', name: 'HTML' },
  css: { icon: '🎨', color: '#264DE4', name: 'CSS' },
  javascript: { icon: '⚡', color: '#F7DF1E', name: 'JavaScript' },
  python: { icon: '🐍', color: '#3776AB', name: 'Python' },
  cpp: { icon: '⚙️', color: '#00599C', name: 'C++' },
  java: { icon: '☕', color: '#ED8B00', name: 'Java' },
  sql: { icon: '🗄️', color: '#336791', name: 'SQL' },
  react: { icon: '⚛️', color: '#61DAFB', name: 'React' },
  git: { icon: '📚', color: '#F05032', name: 'Git' },
  roblox: { icon: '🎮', color: '#E2231A', name: 'Roblox' },
  unity: { icon: '🎮', color: '#FFFFFF', name: 'Unity' },
};

export function ProgrammingLanguageIcon({
  language,
  size = 'md',
  showLabel = false,
}: ProgrammingLanguageIconProps) {
  const data = languageData[language];

  const sizeClasses = {
    sm: 'h-8 w-8 text-lg',
    md: 'h-12 w-12 text-2xl',
    lg: 'h-16 w-16 text-4xl',
  };

  const labelSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className={`rounded-xl flex items-center justify-center ${sizeClasses[size]}`}
        style={{
          background: `linear-gradient(135deg, ${data.color}20, ${data.color}40)`,
        }}
      >
        {data.icon}
      </motion.div>
      {showLabel && (
        <span className={`font-medium ${labelSizes[size]}`}>{data.name}</span>
      )}
    </div>
  );
}
