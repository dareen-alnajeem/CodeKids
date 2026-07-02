import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Gamepad2,
  Trophy,
  Flame,
  Calendar,
  ChevronRight,
  Play,
  Star,
  Gift,
  Target,
} from 'lucide-react';
import { useUserStore, useCourseStore, useGameStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  XPBadge,
  CoinsDisplay,
  StreakCounter,
  LevelProgress,
  DailyReward,
  LeaderboardCard,
  Confetti,
} from '@/components/gamification';
import { CourseCard } from '@/components/courses';
import { GameCard } from '@/components/games';
import { StatCard } from '@/components/common';
import { useState } from 'react';

export function DashboardPage() {
  const { user } = useUserStore();
  const { courses, getFilteredCourses } = useCourseStore();
  const { games, dailyChallenges, leaderboard } = useGameStore();
  const [showConfetti, setShowConfetti] = useState(false);
  const [claimedDays, setClaimedDays] = useState<number[]>([1]);

  const enrolledCourses = courses.filter((c) => user?.enrolledCourses.includes(c.id));
  const recommendedCourses = getFilteredCourses().filter((c) => !user?.enrolledCourses.includes(c.id)).slice(0, 3);

  const handleClaimReward = (day: number) => {
    if (!claimedDays.includes(day)) {
      setClaimedDays([...claimedDays, day]);
      setShowConfetti(true);
    }
  };

  const stats = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      label: 'Lessons Completed',
      value: user?.completedLessons.length || 0,
      color: '#3B82F6',
    },
    {
      icon: <Trophy className=" h-6 w-6" />,
      label: 'Total XP',
      value: user?.xp || 0,
      color: '#F59E0B',
    },
    {
      icon: <Gamepad2 className="h-6 w-6" />,
      label: 'Games Played',
      value: 24,
      color: '#10B981',
    },
    {
      icon: <Flame className="h-6 w-6" />,
      label: 'Current Streak',
      value: user?.streak || 0,
      color: '#EF4444',
    },
  ];

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Link to="/login">
          <Button>Please Login</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Confetti active={showConfetti} onComplete={() => setShowConfetti(false)} />

      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user.displayName}!{' '}
              <motion.span
                animate={{ rotate: [0, 20, -20, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                className="inline-block"
              >
                👋
              </motion.span>
            </h1>
            <p className="text-muted-foreground">
              Ready to continue your coding adventure?
            </p>
          </div>

          <div className="flex items-center gap-4">
            <XPBadge amount={user.xp} size="lg" />
            <CoinsDisplay amount={user.coins} size="lg" />
            <StreakCounter streak={user.streak} size="lg" />
          </div>
        </div>

        {/* Level Progress */}
        <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30">
          <LevelProgress currentXP={user.xp} level={user.level} />
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Daily Challenges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Daily Challenges
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {dailyChallenges.slice(0, 3).map((challenge, index) => (
                    <motion.div
                      key={challenge.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center justify-between p-4 rounded-xl ${
                        challenge.completed
                          ? 'bg-green-100 dark:bg-green-900/30'
                          : 'bg-secondary'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            challenge.completed ? 'bg-green-500 text-white' : 'bg-muted'
                          }`}
                        >
                          {challenge.completed ? (
                            <Star className="h-5 w-5" />
                          ) : (
                            <Calendar className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold">{challenge.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {challenge.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <XPBadge amount={challenge.xpReward} size="sm" />
                        <CoinsDisplay amount={challenge.coinReward} size="sm" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Continue Learning */}
          {enrolledCourses.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Continue Learning</h2>
                <Link to="/courses">
                  <Button variant="ghost">
                    View All <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {enrolledCourses.slice(0, 2).map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <Link to={`/courses/${course.id}`}>
                      <Card className="hover:shadow-lg transition-all group">
                        <CardContent className="p-0">
                          <div className="flex">
                            <div
                              className="w-24 h-24 flex items-center justify-center text-4xl rounded-l-xl"
                              style={{
                                background: `linear-gradient(135deg, ${course.color}20, ${course.color}40)`,
                              }}
                            >
                              {course.icon}
                            </div>
                            <div className="flex-1 p-4">
                              <h3 className="font-bold group-hover:text-primary transition-colors">
                                {course.title}
                              </h3>
                              <div className="mt-2">
                                <div className="flex items-center justify-between text-sm text-muted-foreground mb-1">
                                  <span>Progress</span>
                                  <span>
                                    {Math.round(
                                      ((user.completedLessons.filter((id) =>
                                        course.lessons.some?.((l: { id: string }) => l.id === id)
                                      ).length || 3) / course.totalLessons) * 100
                                    )}
                                    %
                                  </span>
                                </div>
                                <Progress
                                  value={
                                    ((user.completedLessons.filter((id) =>
                                      course.lessons.some?.((l: { id: string }) => l.id === id)
                                    ).length || 3) / course.totalLessons) * 100
                                  }
                                  className="h-2"
                                />
                              </div>
                              <Button
                                size="sm"
                                className="mt-3 kid-button bg-gradient-to-r from-blue-500 to-cyan-500"
                              >
                                <Play className="h-4 w-4 mr-1" />
                                Continue
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Recommended Courses */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Recommended for You</h2>
              <Link to="/courses">
                <Button variant="ghost">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedCourses.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </div>
          </motion.div>

          {/* Popular Games */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Quick Games</h2>
              <Link to="/games">
                <Button variant="ghost">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {games.slice(0, 3).map((game, index) => (
                <GameCard
                  key={game.id}
                  game={game}
                  index={index}
                  onPlay={() => {}}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Daily Rewards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-primary" />
                  Daily Rewards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <DailyReward
                      key={day}
                      day={day}
                      claimed={claimedDays.includes(day)}
                      onClaim={() => handleClaimReward(day)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Top Coders
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboard.slice(0, 5).map((entry) => (
                  <LeaderboardCard
                    key={entry.userId}
                    entry={entry}
                    highlight={entry.userId === user.id}
                  />
                ))}
                <Link to="/leaderboard">
                  <Button variant="outline" className="w-full">
                    View Full Leaderboard
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Recent Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3 justify-center">
                  {user.badges.slice(0, 4).map((badge) => (
                    <motion.div
                      key={badge.id}
                      whileHover={{ scale: 1.1 }}
                      className="h-16 w-16 rounded-full bg-gradient-to-br from-yellow-200 to-amber-300 dark:from-yellow-700 dark:to-amber-800 flex items-center justify-center text-3xl shadow-lg"
                    >
                      {badge.icon}
                    </motion.div>
                  ))}
                </div>
                <Link to="/profile">
                  <Button variant="ghost" className="w-full mt-4">
                    View All Badges
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
