import { motion } from 'motion/react';
import { Database, TrendingUp, Users, Target, Activity } from 'lucide-react';

export function EnterpriseCRM() {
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
              <Database className="w-8 h-8" />
            </div>
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">Enterprise CRM</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            A native, hyper-scalable customer relationship engine powering millions of records with automated pipeline flows.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              { title: "Pipeline Management", desc: "Drag-and-drop kanban boards customized to your specific sales or support cycles.", icon: <TrendingUp className="w-5 h-5"/> },
              { title: "Lead Scoring", desc: "Automated scoring models generated from machine learning to surface high-priority targets.", icon: <Target className="w-5 h-5"/> },
              { title: "Customer 360 View", desc: "Every channel, ticket, and conversation stitched together for a unified history of the customer.", icon: <Users className="w-5 h-5"/> },
              { title: "Activity Tracking", desc: "Monitor calls, SMS, WhatsApp interactions, and emails directly from the prospect's profile.", icon: <Activity className="w-5 h-5"/> },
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
