import { motion } from 'motion/react';
import { ShieldCheck, Target, Users2, Building } from 'lucide-react';

export function About() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 tracking-tight">About DBS Mintek</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Pioneering the future of enterprise contact center operations since 1994. 
            We architect intelligence into every conversation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
           <div>
             <h2 className="text-3xl font-display font-bold mb-6">Our Mission</h2>
             <p className="text-lg text-[var(--text-muted)] mb-6 leading-relaxed">
               To empower global enterprises with hyper-scalable, AI-driven infrastructure that transforms customer interactions into strategic growth centers.
             </p>
             <p className="text-[var(--text-muted)] leading-relaxed">
               DBS Mintek is not just a software provider; we are the operating system for modern business processing. From predictive dialers to generative QA, we replace fragmented toolchains with a unified, secure masterpiece.
             </p>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
                 <Users2 className="w-8 h-8 text-[var(--color-brand-cyan)] mb-4" />
                 <div className="text-3xl font-bold">5,000+</div>
                 <div className="text-sm text-[var(--text-muted)]">Global Team</div>
              </div>
              <div className="glass-card p-6 flex flex-col items-center justify-center text-center">
                 <Building className="w-8 h-8 text-[var(--color-brand-blue)] mb-4" />
                 <div className="text-3xl font-bold">12</div>
                 <div className="text-sm text-[var(--text-muted)]">Global Offices</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
