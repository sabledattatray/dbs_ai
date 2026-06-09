import { motion } from 'motion/react';
import { Network, Database, PhoneCall, BrainCircuit, Users, Building2, Repeat, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: <PhoneCall className="w-6 h-6" />,
    title: "Omnichannel Dialer",
    description: "Predictive, Power, and Preview dialers deeply integrated with Twilio, Asterisk, and SIP providers. Manage routing visually.",
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Enterprise CRM",
    description: "Built-in pipeline management, lead scoring, and automated distribution rules. Designed to handle millions of records.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10"
  },
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "AI Operations Center",
    description: "Auto QA, real-time sentiment analysis, conversation intelligence, and AI-driven coaching for agents.",
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Multi-Tenant SaaS",
    description: "Run infinite child organizations with independent branding, billing, users, and routing rules from a Super Admin.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  },
  {
    icon: <Network className="w-6 h-6" />,
    title: "Visual Workflow Automations",
    description: "Drag-and-drop builder for escalation rules, SMS/Email sequences, API webhooks, and routing logic.",
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Recruitment & WFM",
    description: "In-platform Applicant Tracking System (ATS), shift planning, leave management, and employee onboarding.",
    color: "text-pink-500",
    bg: "bg-pink-500/10"
  }
];

export function Features() {
  return (
    <section id="platform" className="py-32 relative bg-[var(--surface-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-brand-blue)]/10 text-[var(--color-brand-blue)] font-medium text-sm mb-6">
            <CheckCircle className="w-4 h-4" /> Comprehensive Ecosystem
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-6">
            A Complete Contact Center <br /> Operating System
          </h2>
          <p className="text-[var(--text-muted)] text-lg">
            Replace 6 different software subscriptions with one unified, hyper-scalable architecture built for the world's most demanding teams.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-[var(--text-muted)] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
