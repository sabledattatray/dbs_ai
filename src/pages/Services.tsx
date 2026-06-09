import { motion } from 'motion/react';
import { PhoneCall, Inbox, UserPlus, FileText, Database, Shield } from 'lucide-react';

export function Services() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 tracking-tight">Our Services</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            End-to-end business process outsourcing and customer experience management, powered by our proprietary CCOS.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {[
            { title: "Inbound Customer Care", desc: "24/7 omnichannel support with native AI resolution and seamless human handoffs.", icon: <Inbox className="w-6 h-6"/> },
            { title: "Outbound Sales & Lead Gen", desc: "Predictive dialing campaigns tuned for maximum conversion and compliance.", icon: <PhoneCall className="w-6 h-6"/> },
            { title: "Debt Collection", desc: "Ethical, compliant recovery flows modeled with predictive sentiment analysis.", icon: <FileText className="w-6 h-6"/> },
            { title: "Back Office Operations", desc: "Data processing, verification, and manual entry automated through RPA and vision models.", icon: <Database className="w-6 h-6"/> },
            { title: "Virtual Receptionist", desc: "Multi-language call routing, appointment scheduling, and basic triaging using GenAI voice.", icon: <UserPlus className="w-6 h-6"/> },
            { title: "Managed Security & Trust", desc: "Verification services, KYC reviews, and strict compliance monitoring.", icon: <Shield className="w-6 h-6"/> },
          ].map((service, i) => (
            <div key={i} className="glass-card p-8 group transition-transform hover:-translate-y-2">
               <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-brand-cyan)] to-[var(--color-brand-blue)] text-white flex items-center justify-center mb-6 
                 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                 {service.icon}
               </div>
               <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
               <p className="text-[var(--text-muted)] text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
