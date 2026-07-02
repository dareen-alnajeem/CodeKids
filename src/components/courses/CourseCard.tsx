import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Users, Star } from 'lucide-react';
import type { Course } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    advanced: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Link to={`/courses/${course.id}`}>
        <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 group">
          {/* Course Icon Banner */}
          <div
            className="h-32 relative flex items-center justify-center overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${course.color}20, ${course.color}40)`,
            }}
          >
            <motion.div
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="text-6xl"
            >
              {course.icon}
            </motion.div>

            {course.featured && (
              <div className="absolute top-3 right-3">
                <Badge className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white border-0">
                  <Star className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                {course.title}
              </h3>
              <Badge className={difficultyColors[course.difficulty]}>
                {course.difficulty}
              </Badge>
            </div>

            <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
              {course.description}
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{(course.enrolledCount / 1000).toFixed(0)}k</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="px-5 pb-5 pt-0">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < Math.floor(course.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                  />
                ))}
                <span className="text-sm font-medium ml-1">{course.rating}</span>
              </div>
              <Badge variant="secondary" className="font-semibold">
                {course.totalLessons} lessons
              </Badge>
            </div>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
