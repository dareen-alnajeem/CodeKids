import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Trophy,
  Calendar,
  Edit,
  Award,
  Star,
  Flame,
} from 'lucide-react';
import { useUserStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { LevelProgress, BadgeDisplay, XPBadge, CoinsDisplay, StreakCounter } from '@/components/gamification';

const allBadges = [
  { id: 'first-lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯', color: '#10B981', earnedAt: new Date(), requirement: 'Complete 1 lesson' },
  { id: 'streak-7', name: 'Week Warrior', description: '7-day streak', icon: '🔥', color: '#F59E0B', earnedAt: new Date(), requirement: '7-day streak' },
  { id: 'python-hero', name: 'Python Hero', description: 'Master Python basics', icon: '🐍', color: '#3B82F6', requirement: 'Complete Python course' },
  { id: 'code-ninja', name: 'Code Ninja', description: 'Complete 50 lessons', icon: '🥷', color: '#8B5CF6', requirement: 'Complete 50 lessons' },
  { id: 'game-master', name: 'Game Master', description: 'Play 100 games', icon: '🎮', color: '#EC4899', requirement: 'Play 100 games' },
  { id: 'bug-hunter', name: 'Bug Hunter', description: 'Fix 50 bugs', icon: '🐛', color: '#EF4444', requirement: 'Fix 50 bugs' },
  { id: 'helper', name: 'Helper', description: 'Help 10 friends', icon: '🤝', color: '#14B8A6', requirement: 'Help 10 friends' },
  { id: 'creative', name: 'Creative Mind', description: 'Create 5 projects', icon: '💡', color: '#F97316', requirement: 'Create 5 projects' },
  { id: 'winner', name: 'Champion', description: 'Win a competition', icon: '🏆', color: '#EAB308', requirement: 'Win a competition' },
  { id: 'explorer', name: 'Explorer', description: 'Try all game types', icon: '🗺️', color: '#06B6D4', requirement: 'Try all game types' },
  { id: 'streak-30', name: 'Month Master', description: '30-day streak', icon: '🔥', color: '#DC2626', requirement: '30-day streak' },
  { id: 'level-10', name: 'Rising Star', description: 'Reach level 10', icon: '⭐', color: '#7C3AED', requirement: 'Reach level 10' },
];

export function ProfilePage() {
  const { user } = useUserStore();

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Link to="/login">
          <Button>Please Login</Button>
        </Link>
      </div>
    );
  }

  const earnedBadgeIds = user.badges.map((b) => b.id);
  const earnedBadges = allBadges.filter((b) => earnedBadgeIds.includes(b.id));
  const lockedBadges = allBadges.filter((b) => !earnedBadgeIds.includes(b.id));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-8"
      >
        {/* Cover gradient */}
        <div className="absolute inset-0 h-48 rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-10" />

        <div className="pt-24 px-6 pb-6 flex flex-col md:flex-row items-center gap-6">
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <div className="h-32 w-32 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-7xl ring-4 ring-white dark:ring-gray-900 shadow-xl">
              {user.avatar}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute bottom-2 right-2 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
            >
              <Edit className="h-4 w-4" />
            </motion.button>
          </motion.div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold">{user.displayName}</h1>
            <p className="text-muted-foreground">{user.email}</p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4">
              <div className="px-4 py-2 rounded-full bg-secondary flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold">
                  {user.level}
                </span>
                <span className="font-semibold">Level {user.level}</span>
              </div>
              <XPBadge amount={user.xp} />
              <CoinsDisplay amount={user.coins} />
              <StreakCounter streak={user.streak} />
            </div>
          </div>

          <Button variant="outline" className="kid-button">
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </motion.div>

      {/* Level Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-6 rounded-2xl bg-card border-2 mb-8"
      >
        <LevelProgress currentXP={user.xp} level={user.level} />
      </motion.div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: BookOpen, label: 'Lessons Completed', value: user.completedLessons.length, color: '#3B82F6' },
          { icon: Trophy, label: 'Courses Enrolled', value: user.enrolledCourses.length, color: '#F59E0B' },
          { icon: Award, label: 'Badges Earned', value: user.badges.length, color: '#10B981' },
          { icon: Flame, label: 'Best Streak', value: 12, color: '#EF4444' },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-card border-2"
            >
              <Icon className="h-8 w-8 mb-2" style={{ color: stat.color }} />
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="text-muted-foreground text-sm">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Badges Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              My Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {earnedBadges.map((badge) => (
                <BadgeDisplay key={badge.id} badge={badge} earned />
              ))}
              {lockedBadges.slice(0, 6).map((badge) => (
                <BadgeDisplay key={badge.id} badge={badge} earned={false} />
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Activity Section */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: 'Completed "Variables in Python"', time: '2 hours ago', icon: '🐍' },
                  { action: 'Earned "Week Warrior" badge', time: '1 day ago', icon: '🏆' },
                  { action: 'Started "JavaScript Basics"', time: '2 days ago', icon: '⚡' },
                  { action: 'Scored 95% in Memory Game', time: '3 days ago', icon: '🎮' },
                ].map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-secondary"
                  >
                    <span className="text-2xl">{activity.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements Progress */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                Achievement Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Code Ninja', progress: 24, target: 50, icon: '🥷' },
                  { name: 'Month Master', progress: 5, target: 30, icon: '🔥' },
                  { name: 'Game Master', progress: 45, target: 100, icon: '🎮' },
                  { name: 'Rising Star', progress: 8, target: 10, icon: '⭐' },
                ].map((achievement, index) => (
                  <motion.div
                    key={achievement.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{achievement.icon}</span>
                        <span className="font-medium">{achievement.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {achievement.progress}/{achievement.target}
                      </span>
                    </div>
                    <Progress value={(achievement.progress / achievement.target) * 100} className="h-2" />
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
