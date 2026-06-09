import { motion } from 'motion/react';

export function Pricing() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-display text-5xl font-bold mb-6">Enterprise Pricing</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Transparent SaaS pricing scaled by concurrent agents and AI usage.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="glass-card p-8 border-t-4 border-t-[var(--color-text-muted)]">
              <h3 className="text-2xl font-bold font-display mb-2">Professional</h3>
              <p className="text-sm text-[var(--text-muted)] mb-6">For emerging teams up to 500 agents</p>
              <div className="text-4xl font-display font-bold mb-6">$85<span className="text-sm font-sans font-normal text-[var(--text-muted)]">/agent/mo</span></div>
              <ul className="space-y-4 mb-8 text-sm">
                <li>&check; Omnichannel Dialer</li>
                <li>&check; Core CRM</li>
                <li>&check; Standard Analytics</li>
                <li>&check; 99.9% SLA</li>
              </ul>
              <button className="w-full py-3 bg-transparent border border-[var(--border-color)] text-[var(--text-color)] font-bold text-xs uppercase tracking-widest hover:border-[var(--text-color)] transition-colors">Start Free Trial</button>
            </div>
            
            <div className="glass-card p-8 border-t-4 border-t-[var(--color-brand-blue)] relative">
              <div className="absolute top-0 right-0 bg-[var(--color-brand-blue)] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">Recommended</div>
              <h3 className="text-2xl font-bold font-display mb-2">Enterprise AI</h3>
              <p className="text-sm text-[var(--text-muted)] mb-6">Unlimited scale with full AI suite</p>
              <div className="text-4xl font-display font-bold mb-6">Custom<span className="text-sm font-sans font-normal text-[var(--text-muted)]"> pricing</span></div>
              <ul className="space-y-4 mb-8 text-sm">
                <li className="font-semibold text-purple-500">&check; Generative AI Copilot</li>
                <li className="font-semibold text-purple-500">&check; 100% QA Scoring</li>
                <li>&check; Multi-Tenant Architecture</li>
                <li>&check; White-labeling</li>
              </ul>
              <button className="w-full py-3 bg-[var(--color-brand-blue)] text-white font-bold text-xs uppercase tracking-widest hover:bg-opacity-90 transition-colors">Contact Sales</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
