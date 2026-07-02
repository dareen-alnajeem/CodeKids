import { motion } from 'framer-motion';
import { Play, Clock, Star } from 'lucide-react';
import type { Game } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface GameCardProps {
  game: Game;
  index?: number;
  onPlay: () => void;
}

export function GameCard({ game, index = 0, onPlay }: GameCardProps) {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="h-full"
    >
      <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 group cursor-pointer" onClick={onPlay}>
        {/* Game header */}
        <div
          className="h-36 relative flex items-center justify-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${game.color}20, ${game.color}50)`,
          }}
        >
          <motion.div
            whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.3 }}
            className="text-7xl"
          >
            {game.icon}
          </motion.div>

          {/* Play overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center"
            >
              <Play className="h-8 w-8 text-primary ml-1" />
            </motion.div>
          </motion.div>
        </div>

        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
              {game.title}
            </h3>
            <Badge className={difficultyColors[game.difficulty]}>
              {game.difficulty}
            </Badge>
          </div>

          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {game.description}
          </p>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{game.played.toLocaleString()} played</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                <Star className="h-4 w-4" />
                <span className="font-bold">{game.xpReward}</span>
              </div>
              <div className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
                <span>🪙</span>
                <span className="font-bold">{game.coinReward}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
