import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, Badge } from '@/types';

interface UserState {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;

  // Auth actions
  login: (email: string, password: string) => Promise<boolean>;
  register: (displayName: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;

  // User actions
  updateProfile: (updates: Partial<User>) => void;
  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  addBadge: (badge: Badge) => void;
  completeLesson: (lessonId: string) => void;
  enrollCourse: (courseId: string) => void;
}

const defaultBadges: Badge[] = [
  { id: 'first-lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯', color: '#10B981', requirement: 'Complete 1 lesson' },
  { id: 'streak-7', name: 'Week Warrior', description: '7-day streak', icon: '🔥', color: '#F59E0B', requirement: '7-day streak' },
  { id: 'python-hero', name: 'Python Hero', description: 'Master Python basics', icon: '🐍', color: '#3B82F6', requirement: 'Complete Python course' },
  { id: 'code-ninja', name: 'Code Ninja', description: 'Complete 50 lessons', icon: '🥷', color: '#8B5CF6', requirement: 'Complete 50 lessons' },
];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      isLoading: false,

      login: async (email: string, _password: string) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const user: User = {
          id: crypto.randomUUID(),
          email,
          displayName: email.split('@')[0],
          avatar: '🦊',
          role: 'student',
          level: 1,
          xp: 0,
          coins: 100,
          streak: 0,
          badges: [defaultBadges[0]],
          completedLessons: [],
          enrolledCourses: [],
          createdAt: new Date(),
          settings: {
            theme: 'light',
            language: 'en',
            notifications: true,
            soundEffects: true,
            parentalControls: false,
          },
        };

        set({ user, isLoggedIn: true, isLoading: false });
        return true;
      },

      register: async (displayName: string, email: string, _password: string) => {
        set({ isLoading: true });
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const user: User = {
          id: crypto.randomUUID(),
          email,
          displayName,
          avatar: '🦊',
          role: 'student',
          level: 1,
          xp: 0,
          coins: 100,
          streak: 0,
          badges: [defaultBadges[0]],
          completedLessons: [],
          enrolledCourses: [],
          createdAt: new Date(),
          settings: {
            theme: 'light',
            language: 'en',
            notifications: true,
            soundEffects: true,
            parentalControls: false,
          },
        };

        set({ user, isLoggedIn: true, isLoading: false });
        return true;
      },

      logout: () => {
        set({ user: null, isLoggedIn: false });
      },

      updateProfile: (updates) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...updates } });
        }
      },

      addXP: (amount) => {
        const { user } = get();
        if (user) {
          const newXP = user.xp + amount;
          const newLevel = Math.floor(newXP / 500) + 1;
          set({
            user: {
              ...user,
              xp: newXP,
              level: newLevel,
            },
          });
        }
      },

      addCoins: (amount) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, coins: user.coins + amount } });
        }
      },

      incrementStreak: () => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, streak: user.streak + 1 } });
        }
      },

      resetStreak: () => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, streak: 0 } });
        }
      },

      addBadge: (badge) => {
        const { user } = get();
        if (user && !user.badges.find((b) => b.id === badge.id)) {
          set({ user: { ...user, badges: [...user.badges, badge] } });
        }
      },

      completeLesson: (lessonId) => {
        const { user } = get();
        if (user && !user.completedLessons.includes(lessonId)) {
          set({
            user: {
              ...user,
              completedLessons: [...user.completedLessons, lessonId],
            },
          });
        }
      },

      enrollCourse: (courseId) => {
        const { user } = get();
        if (user && !user.enrolledCourses.includes(courseId)) {
          set({
            user: {
              ...user,
              enrolledCourses: [...user.enrolledCourses, courseId],
            },
          });
        }
      },
    }),
    {
      name: 'codekids-user',
    }
  )
);
