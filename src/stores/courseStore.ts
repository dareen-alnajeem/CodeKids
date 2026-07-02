import { create } from 'zustand';
import type { Course, Lesson, ProgrammingLanguage } from '@/types';

interface CourseState {
  courses: Course[];
  currentCourse: Course | null;
  currentLesson: Lesson | null;
  searchQuery: string;
  selectedLanguage: ProgrammingLanguage | 'all';
  selectedDifficulty: 'all' | 'beginner' | 'intermediate' | 'advanced';

  setSearchQuery: (query: string) => void;
  setSelectedLanguage: (language: ProgrammingLanguage | 'all') => void;
  setSelectedDifficulty: (difficulty: 'all' | 'beginner' | 'intermediate' | 'advanced') => void;
  getCourseById: (id: string) => Course | undefined;
  setCurrentCourse: (course: Course | null) => void;
  setCurrentLesson: (lesson: Lesson | null) => void;
  getFilteredCourses: () => Course[];
}

const courseIcons: Record<ProgrammingLanguage, { icon: string; color: string }> = {
  scratch: { icon: '🐱', color: '#FFAB19' },
  html: { icon: '🌐', color: '#E44D26' },
  css: { icon: '🎨', color: '#264DE4' },
  javascript: { icon: '⚡', color: '#F7DF1E' },
  python: { icon: '🐍', color: '#3776AB' },
  cpp: { icon: '⚙️', color: '#00599C' },
  java: { icon: '☕', color: '#ED8B00' },
  sql: { icon: '🗄️', color: '#336791' },
  react: { icon: '⚛️', color: '#61DAFB' },
  git: { icon: '📚', color: '#F05032' },
  roblox: { icon: '🎮', color: '#E2231A' },
  unity: { icon: '🎮', color: '#FFFFFF' },
};

const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Scratch Fundamentals',
    description: 'Learn programming basics with visual block coding. Perfect for beginners!',
    language: 'scratch',
    icon: courseIcons.scratch.icon,
    color: courseIcons.scratch.color,
    difficulty: 'beginner',
    lessons: [],
    totalLessons: 20,
    duration: '10 hours',
    enrolledCount: 15000,
    rating: 4.9,
    instructor: 'Code Master Sarah',
    featured: true,
  },
  {
    id: '2',
    title: 'HTML Adventures',
    description: 'Build your first websites with HTML. Create amazing pages from scratch!',
    language: 'html',
    icon: courseIcons.html.icon,
    color: courseIcons.html.color,
    difficulty: 'beginner',
    lessons: [],
    totalLessons: 15,
    duration: '8 hours',
    enrolledCount: 12000,
    rating: 4.8,
    instructor: 'Web Wizard Alex',
    featured: true,
  },
  {
    id: '3',
    title: 'CSS Styling Magic',
    description: 'Make your websites beautiful with CSS colors, layouts, and animations!',
    language: 'css',
    icon: courseIcons.css.icon,
    color: courseIcons.css.color,
    difficulty: 'beginner',
    lessons: [],
    totalLessons: 18,
    duration: '9 hours',
    enrolledCount: 9500,
    rating: 4.7,
    instructor: 'Design Diva Maya',
    featured: false,
  },
  {
    id: '4',
    title: 'JavaScript Superheroes',
    description: 'Make your websites interactive with JavaScript programming!',
    language: 'javascript',
    icon: courseIcons.javascript.icon,
    color: courseIcons.javascript.color,
    difficulty: 'intermediate',
    lessons: [],
    totalLessons: 25,
    duration: '15 hours',
    enrolledCount: 18000,
    rating: 4.9,
    instructor: 'JS Ninja Max',
    featured: true,
  },
  {
    id: '5',
    title: 'Python Explorers',
    description: 'Learn real programming with Python. Create games, apps, and more!',
    language: 'python',
    icon: courseIcons.python.icon,
    color: courseIcons.python.color,
    difficulty: 'intermediate',
    lessons: [],
    totalLessons: 30,
    duration: '20 hours',
    enrolledCount: 22000,
    rating: 4.9,
    instructor: 'Python Pro Emma',
    featured: true,
  },
  {
    id: '6',
    title: 'C++ Champions',
    description: 'Master the fundamentals of computer programming with C++!',
    language: 'cpp',
    icon: courseIcons.cpp.icon,
    color: courseIcons.cpp.color,
    difficulty: 'advanced',
    lessons: [],
    totalLessons: 35,
    duration: '25 hours',
    enrolledCount: 5000,
    rating: 4.6,
    instructor: 'Code Commander Leo',
    featured: false,
  },
  {
    id: '7',
    title: 'Java Geniuses',
    description: 'Build powerful applications with Java programming language!',
    language: 'java',
    icon: courseIcons.java.icon,
    color: courseIcons.java.color,
    difficulty: 'advanced',
    lessons: [],
    totalLessons: 40,
    duration: '30 hours',
    enrolledCount: 7500,
    rating: 4.7,
    instructor: 'Java Guru Jay',
    featured: false,
  },
  {
    id: '8',
    title: 'SQL Detectives',
    description: 'Learn to work with databases and find information like a detective!',
    language: 'sql',
    icon: courseIcons.sql.icon,
    color: courseIcons.sql.color,
    difficulty: 'intermediate',
    lessons: [],
    totalLessons: 20,
    duration: '12 hours',
    enrolledCount: 6000,
    rating: 4.5,
    instructor: 'Data Detective Diana',
    featured: false,
  },
  {
    id: '9',
    title: 'React Rockstars',
    description: 'Build modern web applications with React framework!',
    language: 'react',
    icon: courseIcons.react.icon,
    color: courseIcons.react.color,
    difficulty: 'advanced',
    lessons: [],
    totalLessons: 28,
    duration: '22 hours',
    enrolledCount: 8500,
    rating: 4.8,
    instructor: 'React Rebel Ryan',
    featured: false,
  },
  {
    id: '10',
    title: 'Git & GitHub Masters',
    description: 'Learn version control and collaborate like a professional developer!',
    language: 'git',
    icon: courseIcons.git.icon,
    color: courseIcons.git.color,
    difficulty: 'intermediate',
    lessons: [],
    totalLessons: 15,
    duration: '8 hours',
    enrolledCount: 4000,
    rating: 4.7,
    instructor: 'Git Guide Grace',
    featured: false,
  },
  {
    id: '11',
    title: 'Roblox Studio Creators',
    description: 'Create your own Roblox games and worlds with Roblox Studio!',
    language: 'roblox',
    icon: courseIcons.roblox.icon,
    color: courseIcons.roblox.color,
    difficulty: 'intermediate',
    lessons: [],
    totalLessons: 25,
    duration: '18 hours',
    enrolledCount: 30000,
    rating: 4.9,
    instructor: 'Roblox Ruler Rafael',
    featured: true,
  },
  {
    id: '12',
    title: 'Unity Game Builders',
    description: 'Create professional games with Unity and C# programming!',
    language: 'unity',
    icon: courseIcons.unity.icon,
    color: courseIcons.unity.color,
    difficulty: 'advanced',
    lessons: [],
    totalLessons: 45,
    duration: '35 hours',
    enrolledCount: 10000,
    rating: 4.8,
    instructor: 'Unity Master Uma',
    featured: false,
  },
];

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: mockCourses,
  currentCourse: null,
  currentLesson: null,
  searchQuery: '',
  selectedLanguage: 'all',
  selectedDifficulty: 'all',

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedLanguage: (language) => set({ selectedLanguage: language }),
  setSelectedDifficulty: (difficulty) => set({ selectedDifficulty: difficulty }),
  getCourseById: (id) => get().courses.find((c) => c.id === id),
  setCurrentCourse: (course) => set({ currentCourse: course }),
  setCurrentLesson: (lesson) => set({ currentLesson: lesson }),

  getFilteredCourses: () => {
    const { courses, searchQuery, selectedLanguage, selectedDifficulty } = get();

    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLanguage = selectedLanguage === 'all' || course.language === selectedLanguage;
      const matchesDifficulty = selectedDifficulty === 'all' || course.difficulty === selectedDifficulty;

      return matchesSearch && matchesLanguage && matchesDifficulty;
    });
  },
}));
