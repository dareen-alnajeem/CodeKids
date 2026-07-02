import { motion } from 'framer-motion';
import { Check, Circle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LessonProgressProps {
  lessons: { id: string; title: string }[];
  completedLessons: string[];
  currentLessonId?: string;
  courseId: string;
}

export function CourseProgress({
  lessons,
  completedLessons,
  currentLessonId,
  courseId,
}: LessonProgressProps) {
  const progress = (completedLessons.length / lessons.length) * 100;

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Course Progress</span>
          <span className="text-muted-foreground">
            {completedLessons.length} / {lessons.length} lessons
          </span>
        </div>
        <div className="h-3 w-full rounded-full bg-secondary overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500"
          />
        </div>
      </div>

      {/* Lesson list */}
      <div className="space-y-2">
        {lessons.map((lesson, index) => {
          const isCompleted = completedLessons.includes(lesson.id);
          const isCurrent = currentLessonId === lesson.id;
          const isLocked = !isCompleted && index > 0 && !completedLessons.includes(lessons[index - 1].id);

          return (
            <Link key={lesson.id} to={`/courses/${courseId}/lessons/${lesson.id}`}>
              <motion.div
                whileHover={{ x: 5 }}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  isCurrent
                    ? 'bg-primary text-primary-foreground'
                    : isCompleted
                      ? 'bg-green-100 dark:bg-green-900/30'
                      : isLocked
                        ? 'bg-gray-100 dark:bg-gray-800 opacity-50'
                        : 'bg-secondary hover:bg-secondary/80'
                }`}
              >
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center ${
                    isCompleted
                      ? 'bg-green-500 text-white'
                      : isCurrent
                        ? 'bg-primary-foreground text-primary'
                        : 'bg-muted'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="text-sm font-bold">{index + 1}</span>
                  )}
                </div>
                <span className="font-medium flex-1">{lesson.title}</span>
                {!isCompleted && !isCurrent && isLocked && (
                  <Circle className="h-4 w-4 text-muted-foreground" />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
