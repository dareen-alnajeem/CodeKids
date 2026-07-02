import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Shield, HelpCircle, BookOpen, Gamepad2, Trophy, Users } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Learn',
      links: [
        { label: 'Courses', href: '/courses', icon: BookOpen },
        { label: 'Games', href: '/games', icon: Gamepad2 },
        { label: 'Leaderboard', href: '/leaderboard', icon: Trophy },
      ],
    },
    {
      title: 'Community',
      links: [
        { label: 'Forums', href: '#', icon: Users },
        { label: 'Help Center', href: '#', icon: HelpCircle },
        { label: 'Contact', href: '#', icon: Mail },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '#', icon: Shield },
        { label: 'Terms of Service', href: '#', icon: Shield },
        { label: 'Parental Guide', href: '#', icon: Shield },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white text-xl font-bold"
              >
                {"</>"}
              </motion.div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                CodeKids
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Making coding fun and accessible for kids everywhere. Learn programming through games, puzzles, and interactive lessons.
            </p>
            <div className="flex gap-3 mt-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          {/* Footer links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
                      >
                        <Icon className="h-4 w-4" />
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} CodeKids. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Shield className="h-4 w-4 text-green-500" />
              COPPA Compliant
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-4 w-4 text-blue-500" />
              KidSafe Certified
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
