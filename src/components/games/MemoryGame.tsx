import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CardData {
  id: number;
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const programmingIcons = ['🐱', '🌐', '🎨', '⚡', '🐍', '⚙️', '☕', '🎮', '⚛️', '📚', '🤖', '💡'];

interface MemoryGameProps {
  difficulty: 'easy' | 'medium' | 'hard';
  onComplete: (score: number) => void;
  onExit: () => void;
}

export function MemoryGame({ difficulty, onComplete, onExit }: MemoryGameProps) {
  const pairsCount = difficulty === 'easy' ? 6 : difficulty === 'medium' ? 8 : 12;
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    initializeGame();
  }, [difficulty]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (startTime && !isComplete) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTime, isComplete]);

  const initializeGame = () => {
    const selectedIcons = [...programmingIcons].slice(0, pairsCount);
    const cardPairs = [...selectedIcons, ...selectedIcons];
    const shuffled = cardPairs
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setStartTime(null);
    setElapsedTime(0);
    setIsComplete(false);
  };

  const handleCardClick = (cardId: number) => {
    if (!startTime) {
      setStartTime(Date.now());
    }

    if (flippedCards.length === 2) return;

    const card = cards.find((c) => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    const newCards = cards.map((c) =>
      c.id === cardId ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);

      const [firstId, secondId] = newFlipped;
      const firstCard = newCards.find((c) => c.id === firstId);
      const secondCard = newCards.find((c) => c.id === secondId);

      if (firstCard && secondCard && firstCard.icon === secondCard.icon) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isMatched: true }
                : c
            )
          );
          setMatches((m) => m + 1);
          setFlippedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (matches === pairsCount && !isComplete) {
      setIsComplete(true);
      const baseScore = 1000;
      const movesPenalty = moves * 10;
      const timePenalty = elapsedTime * 5;
      const finalScore = Math.max(100, baseScore - movesPenalty - timePenalty);
      onComplete(finalScore);
    }
  }, [matches, pairsCount, isComplete, moves, elapsedTime, onComplete]);

  const gridCols =
    difficulty === 'easy'
      ? 'grid-cols-3 sm:grid-cols-4'
      : difficulty === 'medium'
        ? 'grid-cols-4'
        : 'grid-cols-4 sm:grid-cols-6';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary">
            <Clock className="h-4 w-4" />
            <span className="font-mono font-bold">
              {Math.floor(elapsedTime / 60)}:{(elapsedTime % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <div className="px-4 py-2 rounded-full bg-secondary">
            <span className="font-bold">Moves: {moves}</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-secondary">
            <span className="font-bold">Matches: {matches}/{pairsCount}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button onClick={initializeGame} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Restart
          </Button>
          <Button onClick={onExit} variant="ghost" size="sm">
            Exit
          </Button>
        </div>
      </div>

      {/* Game Board */}
      <div className={`grid ${gridCols} gap-3`}>
        <AnimatePresence>
          {cards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
              onClick={() => handleCardClick(card.id)}
              className="aspect-square cursor-pointer perspective-1000"
            >
              <motion.div
                className="relative w-full h-full preserve-3d"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 0.5s',
                }}
              >
                {/* Card Back */}
                <div
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center backface-hidden"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <span className="text-4xl text-white/30">?</span>
                </div>

                {/* Card Front */}
                <div
                  className="absolute inset-0 rounded-xl bg-card border-2 flex items-center justify-center backface-hidden rotate-y-180"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderColor: card.isMatched ? '#10B981' : undefined,
                    backgroundColor: card.isMatched ? 'rgba(16, 185, 129, 0.1)' : undefined,
                  }}
                >
                  <span className="text-4xl">{card.icon}</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Completion Modal */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="bg-card rounded-3xl p-8 text-center shadow-2xl max-w-md mx-4"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">Congratulations!</h2>
              <p className="text-muted-foreground mb-6">
                You completed the puzzle in {moves} moves and {elapsedTime} seconds!
              </p>

              <div className="flex justify-center gap-4 mb-6">
                <div className="px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                  <span className="font-bold">{Math.max(100, 1000 - moves * 10 - elapsedTime * 5)} XP</span>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <Button onClick={initializeGame} className="kid-button">
                  Play Again
                </Button>
                <Button onClick={onExit} variant="outline">
                  Back to Games
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
