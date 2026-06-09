import { motion } from 'motion/react';
import { Building2, Key, ShieldCheck, Globe, Palette } from 'lucide-react';

export function MultiTenantSaaS() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex justify-center items-center mb-6 text-[var(--color-brand-green)]">
             <div className="w-16 h-16 rounded-xl border border-[var(--border-color)] flex items-center justify-center shadow-lg bg-[var(--surface-color)]">
              <Building2 className="w-8 h-8" />
            </div>
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">Multi-Tenant SaaS</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            The core architecture separating organizations. Super Admins govern all; individual tenants operate natively standalone.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            {[
              { title: "Absolute Isolation", desc: "Each tenant features segregated CRM structures, isolated users, bespoke dialers, and secure DB borders.", icon: <ShieldCheck className="w-5 h-5"/> },
              { title: "White-label & Branding", desc: "Tenants can inject custom domains, logos, theme colors, and custom compliance modules.", icon: <Palette className="w-5 h-5"/> },
              { title: "Global Centralized Billing", desc: "Super Admins can inject usage-based billing, subscriptions, and AI token limits per child tenant.", icon: <Globe className="w-5 h-5"/> },
              { title: "Role-Based Access (RBAC)", desc: "Fine-grained policies dictating views, exports, and modification limits per child instance.", icon: <Key className="w-5 h-5"/> },
            ].map((feature, i) => (
              <div key={i} className="glass-card p-8 flex flex-col items-start gap-4 transition-transform hover:-translate-y-1 w-full">
                <div className="p-3 bg-[var(--surface-color)] border border-[var(--border-color)] text-[var(--text-color)] rounded-lg">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-display">{feature.title}</h3>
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
