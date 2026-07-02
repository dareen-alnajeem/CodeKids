export type Theme = 'light' | 'dark';
export type Language = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatar: string;
  role: 'student' | 'parent' | 'admin';
  level: number;
  xp: number;
  coins: number;
  streak: number;
  badges: Badge[];
  completedLessons: string[];
  enrolledCourses: string[];
  createdAt: Date;
  settings: UserSettings;
}

export interface UserSettings {
  theme: Theme;
  language: Language;
  notifications: boolean;
  soundEffects: boolean;
  parentalControls: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  language: ProgrammingLanguage;
  icon: string;
  color: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  lessons: Lesson[];
  totalLessons: number;
  duration: string;
  enrolledCount: number;
  rating: number;
  instructor: string;
  featured: boolean;
}

export type ProgrammingLanguage =
  | 'scratch'
  | 'html'
  | 'css'
  | 'javascript'
  | 'python'
  | 'cpp'
  | 'java'
  | 'sql'
  | 'react'
  | 'git'
  | 'roblox'
  | 'unity';

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl?: string;
  content: string;
  codeExample?: string;
  exercises: Exercise[];
  quiz: QuizQuestion[];
  order: number;
  xpReward: number;
  coinReward: number;
  duration: string;
}

export interface Exercise {
  id: string;
  type: 'code' | 'multiple-choice' | 'fill-blank' | 'drag-drop';
  question: string;
  code?: string;
  options?: string[];
  correctAnswer: string;
  hints: string[];
  xpReward: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earnedAt?: Date;
  requirement: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  target: number;
  xpReward: number;
  coinReward: number;
  completed: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatar: string;
  level: number;
  xp: number;
  streak: number;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  type: GameType;
  icon: string;
  color: string;
  difficulty: 'easy' | 'medium' | 'hard';
  xpReward: number;
  coinReward: number;
  played: number;
}

export type GameType =
  | 'drag-drop'
  | 'code-puzzle'
  | 'find-bug'
  | 'memory'
  | 'logic-maze'
  | 'build-robot';

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  type: string;
  xpReward: number;
  coinReward: number;
  completed: boolean;
  expiresAt: Date;
}

export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  completedAt: Date;
  certificateUrl: string;
}

export interface CodeProject {
  id: string;
  title: string;
  language: ProgrammingLanguage;
  code: string;
  preview?: string;
  createdAt: Date;
  updatedAt: Date;
}
