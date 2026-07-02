import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2 } from 'lucide-react';
import { useGameStore, useUserStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { GameCard, MemoryGame } from '@/components/games';
import { Confetti, XPBadge, CoinsDisplay } from '@/components/gamification';

const gameTypes = [
  { value: 'all', label: 'All Games' },
  { value: 'drag-drop', label: 'Drag & Drop' },
  { value: 'code-puzzle', label: 'Code Puzzle' },
  { value: 'find-bug', label: 'Find the Bug' },
  { value: 'memory', label: 'Memory Game' },
  { value: 'logic-maze', label: 'Logic Maze' },
  { value: 'build-robot', label: 'Robot Builder' },
];

const difficulties = [
  { value: 'all', label: 'All Levels' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

export function GamesPage() {
  const { games, setCurrentGame, currentGame } = useGameStore();
  const { addXP, addCoins } = useUserStore();
  const [selectedType, setSelectedType] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastScore, setLastScore] = useState(0);

  const filteredGames = games.filter((game) => {
    const matchesType = selectedType === 'all' || game.type === selectedType;
    const matchesDifficulty = selectedDifficulty === 'all' || game.difficulty === selectedDifficulty;
    return matchesType && matchesDifficulty;
  });

  const handleGameComplete = (score: number) => {
    setLastScore(score);
    const xp = Math.round((currentGame?.xpReward || 0) * (score / 100));
    const coins = Math.round((currentGame?.coinReward || 0) * (score / 100));
    addXP(xp);
    addCoins(coins);
    setShowConfetti(true);
  };

  const handleExitGame = () => {
    setCurrentGame(null);
  };

  if (currentGame) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <Button variant="ghost" onClick={handleExitGame} className="mb-4">
            ← Back to Games
          </Button>

          <div className="flex items-center gap-4 mb-6">
            <div
              className="h-16 w-16 rounded-2xl flex items-center justify-center text-4xl"
              style={{
                background: `linear-gradient(135deg, ${currentGame.color}20, ${currentGame.color}50)`,
              }}
            >
              {currentGame.icon}
            </div>
            <div>
              <h1 className="text-3xl font-bold">{currentGame.title}</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge>{currentGame.difficulty}</Badge>
                <XPBadge amount={currentGame.xpReward} size="sm" />
                <CoinsDisplay amount={currentGame.coinReward} size="sm" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="bg-card rounded-2xl p-6 border-2">
          {currentGame.type === 'memory' && (
            <MemoryGame
              difficulty={currentGame.difficulty}
              onComplete={handleGameComplete}
              onExit={handleExitGame}
            />
          )}

          {currentGame.type !== 'memory' && (
            <div className="text-center py-20">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-6xl mb-4"
              >
                {currentGame.icon}
              </motion.div>
              <h2 className="text-2xl font-bold mb-2">{currentGame.title}</h2>
              <p className="text-muted-foreground mb-6">{currentGame.description}</p>
              <Button onClick={handleExitGame} className="kid-button">
                Back to Games
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <Gamepad2 className="h-10 w-10 text-primary" />
          <h1 className="text-4xl font-bold">Coding Games</h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Learn programming concepts through fun games!
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4 mb-8"
      >
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Game Type" />
          </SelectTrigger>
          <SelectContent>
            {gameTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            {difficulties.map((diff) => (
              <SelectItem key={diff.value} value={diff.value}>
                {diff.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </motion.div>

      {/* Game Type Pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-2 mb-8"
      >
        {gameTypes.slice(1).map((type) => (
          <motion.div
            key={type.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Badge
              variant={selectedType === type.value ? 'default' : 'secondary'}
              className="cursor-pointer px-3 py-1"
              onClick={() => setSelectedType(selectedType === type.value ? 'all' : type.value)}
            >
              {type.label}
            </Badge>
          </motion.div>
        ))}
      </motion.div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map((game, index) => (
          <GameCard
            key={game.id}
            game={game}
            index={index}
            onPlay={() => setCurrentGame(game)}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredGames.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">🎮</div>
          <h3 className="text-xl font-bold mb-2">No games found</h3>
          <p className="text-muted-foreground">Try selecting different filters</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSelectedType('all');
              setSelectedDifficulty('all');
            }}
          >
            Clear Filters
          </Button>
        </motion.div>
      )}

      {/* Score Modal */}
      {lastScore > 0 && !showConfetti && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-4 right-4 p-4 rounded-2xl bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-bold shadow-lg"
        >
          <p>Score: {lastScore}%</p>
        </motion.div>
      )}
    </div>
  );
}
