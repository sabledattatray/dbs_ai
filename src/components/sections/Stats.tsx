import { motion } from 'motion/react';
import { Globe, Server, ShieldCheck, Activity } from 'lucide-react';

const metrics = [
  { value: "500+", label: "Global Enterprise Clients", icon: <Globe className="w-5 h-5 text-blue-500" /> },
  { value: "1,200+", label: "Concurrent Agents Supported", icon: <Users className="w-5 h-5 text-cyan-500" /> },
  { value: "99.99%", label: "System Availability SLA", icon: <Server className="w-5 h-5 text-emerald-500" /> },
  { value: "24/7", label: "AI Operations & Support", icon: <Activity className="w-5 h-5 text-purple-500" /> },
];

import { Users } from 'lucide-react';

export function Stats() {
  return (
    <section className="py-20 border-y border-[var(--border-color)] relative overflow-hidden bg-[var(--bg-color)]">
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="p-3 bg-[var(--surface-color)] rounded-2xl mb-4 border border-[var(--border-color)] group-hover:-translate-y-2 transition-transform shadow-lg">
                 {metric.icon}
              </div>
              <div className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-2 text-gradient">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-[var(--text-muted)] uppercase tracking-wider">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 pt-10 border-t border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-3">
             <ShieldCheck className="w-6 h-6 text-[var(--color-brand-blue)]" />
             <span className="font-medium">Enterprise Grade Security & Compliance</span>
           </div>
           <div className="flex flex-wrap gap-4 md:gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Mock Certs */}
             {["SOC2 Type II", "ISO 27001", "GDPR Ready", "HIPAA Compliant"].map((cert, i) => (
               <div key={i} className="px-4 py-2 rounded-lg border border-[var(--text-muted)] text-sm font-mono font-bold tracking-tight">
                 {cert}
               </div>
             ))}
           </div>
        </div>
      </div>
    </section>
  );
}
