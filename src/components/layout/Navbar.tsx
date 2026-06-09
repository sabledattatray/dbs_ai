import { ShieldAlert, Moon, Sun, Menu, X } from 'react-hot-icons'; // I will use lucide-react instead of react-hot-icons
import { Moon as MoonIcon, Sun as SunIcon, Menu as MenuIcon, X as XIcon, Hexagon } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../ThemeProvider';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Platform', href: '/' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'AI Features', href: '/ai' },
    { name: 'Resources', href: '/resources' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Agent Portal', href: '/agent-portal' },
    { name: 'Admin', href: '/admin' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-cyan)] flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Hexagon className="w-6 h-6 fill-current" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              DBS <span className="text-[var(--text-muted)] font-medium">Mintek</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-full hover:bg-[var(--surface-color)] transition-colors text-[var(--text-muted)]"
              >
                {theme === 'dark' ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
              </button>
              <Link to="/login">
                <button className="hidden lg:block px-4 py-2 text-sm font-medium hover:text-[var(--color-brand-blue)] transition-colors">
                  Log In
                </button>
              </Link>
              <button className="px-5 py-2.5 rounded-full bg-[var(--text-color)] text-[var(--bg-color)] text-sm font-medium hover:scale-105 transition-transform">
                Request Demo
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full text-[var(--text-muted)]"
            >
              {theme === 'dark' ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[var(--text-color)]"
            >
              {isMobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card border-t border-[var(--border-color)] overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block px-3 py-4 text-base font-medium border-b border-[var(--border-color)] last:border-0"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="w-full px-5 py-3 rounded-xl border border-[var(--border-color)] font-medium">
                    Log In
                  </button>
                </Link>
                <button className="w-full px-5 py-3 rounded-xl bg-[var(--text-color)] text-[var(--bg-color)] font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                  Request Demo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
