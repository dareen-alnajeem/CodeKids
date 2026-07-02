import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, LayoutGrid, List } from 'lucide-react';
import { useCourseStore } from '@/stores';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CourseCard } from '@/components/courses';
import type { ProgrammingLanguage } from '@/types';

const languages: { value: ProgrammingLanguage | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All Languages', icon: '📚' },
  { value: 'scratch', label: 'Scratch', icon: '🐱' },
  { value: 'html', label: 'HTML', icon: '🌐' },
  { value: 'css', label: 'CSS', icon: '🎨' },
  { value: 'javascript', label: 'JavaScript', icon: '⚡' },
  { value: 'python', label: 'Python', icon: '🐍' },
  { value: 'cpp', label: 'C++', icon: '⚙️' },
  { value: 'java', label: 'Java', icon: '☕' },
  { value: 'sql', label: 'SQL', icon: '🗄️' },
  { value: 'react', label: 'React', icon: '⚛️' },
  { value: 'git', label: 'Git', icon: '📚' },
  { value: 'roblox', label: 'Roblox', icon: '🎮' },
  { value: 'unity', label: 'Unity', icon: '🎮' },
];

const difficulties = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

export function CoursesPage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedLanguage,
    setSelectedLanguage,
    selectedDifficulty,
    setSelectedDifficulty,
    getFilteredCourses,
  } = useCourseStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const filteredCourses = getFilteredCourses();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Explore Courses</h1>
        <p className="text-muted-foreground text-lg">
          Choose from 50+ courses in 12 programming languages
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col lg:flex-row gap-4 mb-8"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 kid-input"
          />
        </div>

        <Select
          value={selectedLanguage}
          onValueChange={(value) => setSelectedLanguage(value as ProgrammingLanguage | 'all')}
        >
          <SelectTrigger className="w-full lg:w-48">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            {languages.map((lang) => (
              <SelectItem key={lang.value} value={lang.value}>
                <span className="flex items-center gap-2">
                  <span>{lang.icon}</span>
                  <span>{lang.label}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={selectedDifficulty}
          onValueChange={(value) => setSelectedDifficulty(value as 'all' | 'beginner' | 'intermediate' | 'advanced')}
        >
          <SelectTrigger className="w-full lg:w-40">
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

        <div className="flex gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      {/* Language Pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-2 mb-8"
      >
        {languages.slice(1).map((lang) => (
          <motion.div
            key={lang.value}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Badge
              variant={selectedLanguage === lang.value ? 'default' : 'secondary'}
              className="cursor-pointer px-3 py-1 text-sm"
              onClick={() =>
                setSelectedLanguage(
                  selectedLanguage === lang.value ? 'all' : lang.value
                )
              }
            >
              <span className="mr-1">{lang.icon}</span>
              {lang.label}
            </Badge>
          </motion.div>
        ))}
      </motion.div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">
          Found <span className="font-bold text-foreground">{filteredCourses.length}</span> courses
        </p>
      </div>

      {/* Course Grid */}
      <div
        className={
          viewMode === 'grid'
            ? 'grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
        }
      >
        {filteredCourses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            {viewMode === 'grid' ? (
              <CourseCard course={course} index={index} />
            ) : (
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card border-2 hover:border-primary/50 transition-all"
              >
                <div
                  className="h-20 w-20 rounded-xl flex items-center justify-center text-4xl"
                  style={{
                    background: `linear-gradient(135deg, ${course.color}20, ${course.color}40)`,
                  }}
                >
                  {course.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg">{course.title}</h3>
                  <p className="text-muted-foreground text-sm truncate">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <Badge>{course.difficulty}</Badge>
                    <span className="text-muted-foreground">
                      {course.totalLessons} lessons
                    </span>
                    <span className="text-muted-foreground">{course.duration}</span>
                  </div>
                </div>
                <Button className="kid-button">
                  <BookOpen className="h-4 w-4 mr-1" />
                  Start
                </Button>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">No courses found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filters
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearchQuery('');
              setSelectedLanguage('all');
              setSelectedDifficulty('all');
            }}
          >
            Clear Filters
          </Button>
        </motion.div>
      )}
    </div>
  );
}
