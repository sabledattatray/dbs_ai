import { motion } from 'motion/react';
import { Workflow, Zap, Bell, Link as LinkIcon, RefreshCw } from 'lucide-react';

export function VisualWorkflows() {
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
              <Workflow className="w-8 h-8" />
            </div>
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">Visual Workflows</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Automate routine tasks and design intricate logic with our visual, drag-and-drop automation builder.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              { title: "Drag-and-Drop Triggers", desc: "Easily set up triggers on lead state changes, call dispositions, or form submissions.", icon: <Zap className="w-5 h-5"/> },
              { title: "Omnichannel Sequences", desc: "String together delays, auto-SMS, email drip campaigns, and automated agent callbacks.", icon: <RefreshCw className="w-5 h-5"/> },
              { title: "API Integrations", desc: "Push or pull data visually using REST APIs and webhooks linked directly into your flow.", icon: <LinkIcon className="w-5 h-5"/> },
              { title: "Escalation Rules", desc: "Automate SLA warnings and trigger supervisor escalations before thresholds are breached.", icon: <Bell className="w-5 h-5"/> },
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
