import { motion } from 'motion/react';
import { BarChart3, PieChart, ActivitySquare, Download, Layers } from 'lucide-react';

export function AnalyticsHub() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex justify-center items-center mb-6 text-[var(--color-brand-cyan)]">
             <div className="w-16 h-16 rounded-xl border border-[var(--border-color)] flex items-center justify-center shadow-lg bg-[var(--surface-color)]">
              <BarChart3 className="w-8 h-8" />
            </div>
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">Analytics Hub</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Executive visibility down to the granular interaction. Actionable intelligence delivered in real-time.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              { title: "Executive Dashboards", desc: "Macro-level views of system health, revenue generation, billable minutes, and total seat consumption.", icon: <ActivitySquare className="w-5 h-5"/> },
              { title: "Agent Performance", desc: "Micro-level analysis on wrap times, connection rates, scheduled breaks, and historic metrics.", icon: <PieChart className="w-5 h-5"/> },
              { title: "Integration Ready", desc: "Automated integrations pushing live streams right into BI Tools like PowerBI, Microsoft Fabric, or Looker.", icon: <Layers className="w-5 h-5"/> },
              { title: "Compliance Exports", desc: "Granular PDF and structured CSV exports ensuring ISO & specific regional regulatory compliances.", icon: <Download className="w-5 h-5"/> },
            ].map((feature, i) => (
              <div key={i} className="glass-card p-8 transition-transform hover:-translate-y-1">
                <div className="mb-4 text-[var(--text-color)] opacity-80">{feature.icon}</div>
                <h3 className="text-xl font-bold font-display mb-4">{feature.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
