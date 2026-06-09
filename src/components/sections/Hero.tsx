import { motion } from 'motion/react';
import { ArrowRight, Play, ShieldCheck, Activity, Users, Headset } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none blueprint-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[var(--color-brand-blue)] rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[var(--color-brand-cyan)] rounded-full mix-blend-screen filter blur-[150px] opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card w-fit border-[var(--color-brand-blue)]/30 backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-brand-cyan)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-brand-cyan)]"></span>
              </span>
              <span className="text-sm font-medium tracking-wide uppercasetext-[var(--color-text-dark)] dark:text-blue-200">
                Contact Center OS 2.0 is Live
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              Transform Conversations Into <br/>
              <span className="text-gradient">Business Growth</span>
            </h1>

            <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-xl leading-relaxed">
              The ultimate AI-powered Contact Center ecosystem. A unified platform combining enterprise CRM, intelligent dialers, and advanced workforce automation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-cyan)] text-white font-medium text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 group">
                Request Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-card font-medium text-lg hover:bg-[var(--surface-color)] transition-all">
                <Play className="w-5 h-5" />
                Watch Platform Tour
              </button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-[var(--border-color)]">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                    className="w-12 h-12 rounded-full border-2 border-[var(--bg-color)]"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-yellow-500 mb-1">
                  {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
                </div>
                <p className="text-sm font-medium text-[var(--text-muted)] group">
                  Trusted by 500+ global enterprises
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Visuals - Abstract Dashboard UI */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] w-full"
          >
             {/* Main Big Card */}
            <div className="absolute inset-0 glass-card rounded-2xl p-6 shadow-2xl overflow-hidden flex flex-col">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-[var(--border-color)]">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="text-xs font-mono text-[var(--text-muted)]">dbs-mintek.ai/dashboard</div>
              </div>

              {/* Mock Dashboard Content */}
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="col-span-2 bg-[var(--surface-color)] rounded-xl p-4 border border-[var(--border-color)]">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-medium">Live Queue Status</span>
                    <ShieldCheck className="w-4 h-4 text-[var(--color-brand-green)]" />
                  </div>
                  <div className="flex gap-1 items-end h-24">
                    {[30, 40, 25, 50, 45, 60, 35, 70, 55, 80, 40, 60].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="flex-1 bg-gradient-to-t from-[var(--color-brand-blue)] to-[var(--color-brand-cyan)] rounded-t-sm opacity-80"
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-[var(--surface-color)] rounded-xl p-4 border border-[var(--border-color)] flex flex-col justify-center">
                  <div className="flex gap-3 items-center mb-2">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                      <Headset className="w-5 h-5"/>
                    </div>
                    <span className="text-sm text-[var(--text-muted)]">Active Agents</span>
                  </div>
                  <span className="font-display text-3xl font-bold">1,248</span>
                </div>

                <div className="bg-[var(--surface-color)] rounded-xl p-4 border border-[var(--border-color)] flex flex-col justify-center">
                  <div className="flex gap-3 items-center mb-2">
                    <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                      <Activity className="w-5 h-5"/>
                    </div>
                    <span className="text-sm text-[var(--text-muted)]">SLA Success</span>
                  </div>
                  <span className="font-display text-3xl font-bold text-[var(--color-brand-green)]">99.9%</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-6 -top-6 glass rounded-xl p-4 shadow-xl max-w-[200px]"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[var(--text-muted)]">Sentiment</div>
                  <div className="font-bold text-sm text-[var(--color-brand-green)]">Highly Positive</div>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
