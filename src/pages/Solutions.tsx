import { motion } from 'motion/react';
import { Hexagon } from 'lucide-react';

export function Solutions() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex justify-center items-center mb-6">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-cyan)] flex items-center justify-center text-white shadow-lg">
              <Hexagon className="w-8 h-8 fill-current" />
            </div>
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">Our Solutions</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Tailored enterprise contact center solutions across industries.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              "Inbound Support",
              "Outbound Sales",
              "Telemarketing",
              "Lead Generation",
              "Debt Collection",
              "Technical Support"
            ].map((sol, i) => (
              <div key={i} className="glass-card p-8 transition-transform hover:-translate-y-1">
                <h3 className="text-xl font-bold font-display mb-4">{sol}</h3>
                <p className="text-[var(--text-muted)] text-sm">
                  Enterprise-grade {sol.toLowerCase()} operations powered by context-aware AI and generative agents.
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
