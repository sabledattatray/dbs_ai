import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';

export function Resources() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex justify-center items-center mb-6 text-emerald-500">
            <BookOpen className="w-16 h-16" />
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">Resource Center</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Case studies, guides, and API documentation.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              "API Documentation",
              "Case Studies",
              "Implementation Guide",
              "Webinars",
              "Blog",
              "Community Forum"
            ].map((sol, i) => (
              <div key={i} className="glass border border-[var(--border-color)] p-6 hover:border-[var(--color-brand-cyan)] transition-colors cursor-pointer">
                <h3 className="text-lg font-bold font-display mb-2">{sol}</h3>
                <p className="text-[var(--text-muted)] text-xs mb-4">
                  Access the latest materials regarding {sol.toLowerCase()}.
                </p>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-brand-cyan)]">Read More &rarr;</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
