import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Play,
  BookOpen,
  Gamepad2,
  Trophy,
  Star,
  Users,
  Globe,
  Shield,
  ChevronRight,
  Sparkles,
  Zap,
  Heart,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CourseCard } from '@/components/courses';
import { useCourseStore } from '@/stores';

const stats = [
  { label: 'Students', value: '1M+', icon: Users },
  { label: 'Courses', value: '50+', icon: BookOpen },
  { label: 'Lessons', value: '500+', icon: Zap },
  { label: 'Countries', value: '150+', icon: Globe },
];

const features = [
  {
    icon: Gamepad2,
    title: 'Learn Through Games',
    description: 'Coding becomes a fun adventure with our interactive games and puzzles.',
    color: '#10B981',
  },
  {
    icon: Sparkles,
    title: 'Real Projects',
    description: 'Build real apps, games, and websites while learning to code.',
    color: '#F59E0B',
  },
  {
    icon: Trophy,
    title: 'Earn Rewards',
    description: 'Collect XP, coins, badges, and certificates as you progress.',
    color: '#3B82F6',
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    description: 'Parent controls and a kid-safe community for learning.',
    color: '#8B5CF6',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Parent',
    text: 'My daughter loves this platform! She has learned so much about coding while having fun.',
    avatar: '👩‍👧',
  },
  {
    name: 'John D.',
    role: 'Parent',
    text: 'The gamification keeps my son engaged. He actually asks to practice coding!',
    avatar: '👨‍👦',
  },
  {
    name: 'Lisa K.',
    role: 'Teacher',
    text: 'Best investment in kids education. They are learning skills for the future.',
    avatar: '👩‍🏫',
  },
];

export function LandingPage() {
  const { courses } = useCourseStore();
  const featuredCourses = courses.filter((c) => c.featured).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
            }}
            transition={{ duration: 25, repeat: Infinity }}
            className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 pt-16 pb-24">
          {/* Navbar */}
          <nav className="flex items-center justify-between mb-16">
            <Link to="/" className="flex items-center gap-2">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white text-2xl font-bold"
              >
                {"</>"}
              </motion.div>
              <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                CodeKids
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost" className="font-semibold">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button className="kid-button rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
                  Get Started
                </Button>
              </Link>
            </div>
          </nav>

          {/* Hero Content */}
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold text-sm mb-6">
                <Sparkles className="h-4 w-4" />
                <span>Trusted by over 1 million parents worldwide</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-green-500 bg-clip-text text-transparent">
                  Learn to Code
                </span>
                <br />
                <span className="text-foreground">Through Play</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join millions of kids learning programming through fun games and
                interactive lessons. No experience needed!
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button
                    size="lg"
                    className="kid-button text-lg px-8 py-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Start Learning Free
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 rounded-full"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Watch Demo
                </Button>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm"
                  >
                    <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="text-3xl font-bold">{stat.value}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="absolute top-32 left-10 text-6xl hidden lg:block"
        >
          🚀
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 4, delay: 1 }}
          className="absolute top-48 right-16 text-5xl hidden lg:block"
        >
          🎮
        </motion.div>
        <motion.div
          animate={{ y: [0, -25, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
          className="absolute bottom-32 left-1/4 text-4xl hidden lg:block"
        >
          ⚡
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, delay: 1.5 }}
          className="absolute bottom-48 right-1/4 text-5xl hidden lg:block"
        >
          🌟
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Why Kids Love Us</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our platform is designed from the ground up to make learning to code
              fun, engaging, and rewarding for children of all ages.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl bg-card border-2 hover:shadow-xl transition-all"
                >
                  <div
                    className="h-14 w-14 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${feature.color}20` }}
                  >
                    <Icon className="h-7 w-7" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">Featured Courses</h2>
              <p className="text-muted-foreground text-lg">
                Start your coding journey with our most popular courses
              </p>
            </div>
            <Link to="/courses">
              <Button variant="ghost" className="font-semibold">
                View All <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-gradient-to-b from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Three simple steps to start your coding adventure
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: '01',
                title: 'Create Account',
                description: 'Sign up for free and set up your kid-friendly profile',
                icon: '👤',
              },
              {
                step: '02',
                title: 'Choose Your Path',
                description: 'Select from Scratch, Python, JavaScript and more',
                icon: '🎯',
              },
              {
                step: '03',
                title: 'Start Learning',
                description: 'Play games, complete lessons, earn rewards!',
                icon: '🚀',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="relative inline-flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 mb-6">
                  <span className="text-4xl">{item.icon}</span>
                  <span className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-card flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">What Parents Say</h2>
            <p className="text-muted-foreground text-lg">
              Join thousands of happy families learning to code
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border-2"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 p-12 text-center text-white"
          >
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <Heart className="h-16 w-16 mx-auto mb-6 opacity-90" />
              <h2 className="text-4xl font-bold mb-4">
                Ready to Start Your Coding Journey?
              </h2>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Join over 1 million kids already learning to code. It's free to get
                started!
              </p>
              <Link to="/register">
                <Button
                  size="lg"
                  className="kid-button text-lg px-8 py-6 bg-white text-blue-600 hover:bg-white/90"
                >
                  Get Started Free
                  <ChevronRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-white/10"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/10"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
