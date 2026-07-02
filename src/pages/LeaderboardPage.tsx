import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Flame, Star, Crown, Users } from 'lucide-react';
import { useGameStore, useUserStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LeaderboardCard } from '@/components/gamification';

type TimeFrame = 'daily' | 'weekly' | 'monthly' | 'all-time';
type Category = 'xp' | 'streak' | 'lessons';

export function LeaderboardPage() {
  const { leaderboard } = useGameStore();
  const { user } = useUserStore();
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('weekly');
  const [, setCategory] = useState<Category>('xp');

  const timeFrames: { value: TimeFrame; label: string }[] = [
    { value: 'daily', label: 'Today' },
    { value: 'weekly', label: 'This Week' },
    { value: 'monthly', label: 'This Month' },
    { value: 'all-time', label: 'All Time' },
  ];

  const categories: { value: Category; label: string; icon: typeof Trophy }[] = [
    { value: 'xp', label: 'XP Points', icon: Star },
    { value: 'streak', label: 'Streak', icon: Flame },
    { value: 'lessons', label: 'Lessons', icon: Medal },
  ];

  const topThree = leaderboard.slice(0, 3);
  const restOfLeaderboard = leaderboard.slice(3);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-block mb-4"
        >
          <Trophy className="h-16 w-16 text-yellow-500" />
        </motion.div>
        <h1 className="text-4xl font-bold mb-2">Leaderboard</h1>
        <p className="text-muted-foreground text-lg">
          Compete with other coders and climb the ranks!
        </p>
      </motion.div>

      {/* Time Frame Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex justify-center mb-8"
      >
        <div className="inline-flex rounded-full bg-secondary p-1">
          {timeFrames.map((tf) => (
            <Button
              key={tf.value}
              variant={timeFrame === tf.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setTimeFrame(tf.value)}
              className="rounded-full"
            >
              {tf.label}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Top 3 Podium */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center items-end gap-4 mb-12"
      >
        {/* 2nd Place */}
        <div className="text-center">
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3, type: 'spring' }}
            className="relative"
          >
            <div className="h-16 w-16 mx-auto rounded-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center text-3xl mb-2 shadow-lg">
              {topThree[1]?.avatar || '🥈'}
            </div>
            <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold text-sm">
              2
            </div>
          </motion.div>
          <p className="font-bold mt-2">{topThree[1]?.displayName}</p>
          <p className="text-sm text-muted-foreground">
            {topThree[1]?.xp.toLocaleString()} XP
          </p>
          <div className="mt-4 h-24 w-28 rounded-t-xl bg-gradient-to-t from-gray-300 to-gray-200 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
            <Medal className="h-8 w-8 text-gray-500" />
          </div>
        </div>

        {/* 1st Place */}
        <div className="text-center">
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="relative"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-20 w-20 mx-auto rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 flex items-center justify-center text-4xl mb-2 shadow-lg ring-4 ring-yellow-400"
            >
              {topThree[0]?.avatar || '🥇'}
            </motion.div>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-6 left-1/2 -translate-x-1/2"
            >
              <Crown className="h-8 w-8 text-yellow-500" />
            </motion.div>
            <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-yellow-500 flex items-center justify-center text-white font-bold text-sm">
              1
            </div>
          </motion.div>
          <p className="font-bold text-lg mt-2">{topThree[0]?.displayName}</p>
          <p className="text-sm text-muted-foreground">
            {topThree[0]?.xp.toLocaleString()} XP
          </p>
          <div className="mt-4 h-32 w-32 rounded-t-xl bg-gradient-to-t from-yellow-400 to-yellow-300 dark:from-yellow-700 dark:to-yellow-600 flex items-center justify-center shadow-lg">
            <Trophy className="h-10 w-10 text-yellow-600 dark:text-yellow-300" />
          </div>
        </div>

        {/* 3rd Place */}
        <div className="text-center">
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="relative"
          >
            <div className="h-14 w-14 mx-auto rounded-full bg-gradient-to-br from-amber-600 to-orange-800 flex items-center justify-center text-2xl mb-2 shadow-lg">
              {topThree[2]?.avatar || '🥉'}
            </div>
            <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-amber-700 flex items-center justify-center text-white font-bold text-sm">
              3
            </div>
          </motion.div>
          <p className="font-bold mt-2">{topThree[2]?.displayName}</p>
          <p className="text-sm text-muted-foreground">
            {topThree[2]?.xp.toLocaleString()} XP
          </p>
          <div className="mt-4 h-16 w-28 rounded-t-xl bg-gradient-to-t from-amber-600 to-amber-500 dark:from-amber-900 dark:to-amber-800 flex items-center justify-center">
            <Medal className="h-6 w-6 text-amber-300" />
          </div>
        </div>
      </motion.div>

      {/* Category Tabs */}
      <Tabs defaultValue="xp" className="mb-8" onValueChange={(v) => setCategory(v as Category)}>
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <TabsTrigger key={cat.value} value={cat.value} className="flex items-center gap-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{cat.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat.value} value={cat.value}>
            {/* Your Rank */}
            {user && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-6"
              >
                <div className="p-4 rounded-2xl bg-primary/10 border-2 border-primary">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-muted-foreground">Your Rank</p>
                    <p className="font-bold">#42</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Rest of Leaderboard */}
            <div className="space-y-3">
              {restOfLeaderboard.map((entry) => (
                <LeaderboardCard
                  key={entry.userId}
                  entry={entry}
                  highlight={entry.userId === user?.id}
                />
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid md:grid-cols-3 gap-4 mt-12"
      >
        <div className="p-6 rounded-2xl bg-card border-2 text-center">
          <Users className="h-8 w-8 mx-auto text-primary mb-2" />
          <p className="text-3xl font-bold">125,432</p>
          <p className="text-muted-foreground">Total Participants</p>
        </div>
        <div className="p-6 rounded-2xl bg-card border-2 text-center">
          <Flame className="h-8 w-8 mx-auto text-orange-500 mb-2" />
          <p className="text-3xl font-bold">{topThree[0]?.streak}</p>
          <p className="text-muted-foreground">Highest Streak</p>
        </div>
        <div className="p-6 rounded-2xl bg-card border-2 text-center">
          <Star className="h-8 w-8 mx-auto text-yellow-500 mb-2" />
          <p className="text-3xl font-bold">{topThree[0]?.xp.toLocaleString()}</p>
          <p className="text-muted-foreground">Highest XP</p>
        </div>
      </motion.div>
    </div>
  );
}
