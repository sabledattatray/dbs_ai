import { motion } from 'motion/react';
import { Hexagon } from 'lucide-react';

export function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full space-y-8 glass-card p-10 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-blue)] rounded-full mix-blend-screen filter blur-[50px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[var(--color-brand-cyan)] rounded-full mix-blend-screen filter blur-[50px] opacity-20" />
        
        <div className="text-center relative z-10">
          <div className="mx-auto w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-cyan)] flex items-center justify-center text-white shadow-lg mb-6">
            <Hexagon className="w-6 h-6 fill-current" />
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight">
            Sign in to DBS Mintek
          </h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Access your Contact Center OS
          </p>
        </div>
        
        <form className="mt-8 space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none relative block w-full px-4 py-3 border border-[var(--border-color)] bg-[var(--surface-color)] placeholder:text-[var(--text-muted)] text-[var(--text-color)] focus:outline-none focus:ring-1 focus:ring-[var(--color-brand-blue)] focus:border-[var(--color-brand-blue)] sm:text-sm"
                placeholder="Work Email"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none relative block w-full px-4 py-3 border border-[var(--border-color)] bg-[var(--surface-color)] placeholder:text-[var(--text-muted)] text-[var(--text-color)] focus:outline-none focus:ring-1 focus:ring-[var(--color-brand-blue)] focus:border-[var(--color-brand-blue)] sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border-[var(--border-color)] bg-[var(--surface-color)] text-[var(--color-brand-blue)] focus:ring-[var(--color-brand-blue)] accent-[var(--color-brand-blue)]"
              />
              <label htmlFor="remember-me" className="ml-2 block text-xs text-[var(--text-muted)] uppercase tracking-widest">
                Remember me
              </label>
            </div>

            <div className="text-xs uppercase tracking-widest">
              <a href="#" className="font-medium text-[var(--color-brand-blue)] hover:text-blue-500">
                Forgot password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-xs font-bold uppercase tracking-widest text-[#fff] bg-[var(--color-brand-blue)] hover:bg-blue-700 hover:text-[#fff] hover:border-transparent focus:outline-none"
            >
              Sign in
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
