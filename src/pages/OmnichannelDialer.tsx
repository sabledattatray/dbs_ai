import { motion } from 'motion/react';
import { PhoneCall, Network, PhoneForwarded, Settings, Mic, Headphones } from 'lucide-react';

export function OmnichannelDialer() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex justify-center items-center mb-6 text-[var(--color-brand-blue)]">
            <div className="w-16 h-16 rounded-xl border border-[var(--border-color)] flex items-center justify-center shadow-lg bg-[var(--surface-color)]">
              <PhoneCall className="w-8 h-8" />
            </div>
          </div>
          <h1 className="font-display text-5xl font-bold mb-6">Omnichannel Dialer</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Intelligent VoIP infrastructure supporting Asterisk, Twilio, and native WebRTC inside the browser.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              { title: "Predictive & Power AI", desc: "AI-driven dialing speeds that adjust based on drop rates and live agent availability.", icon: <Settings className="w-5 h-5"/> },
              { title: "Visual IVR Builder", desc: "Drag-and-drop call flows, DTMF routing, and multi-language support out of the box.", icon: <Network className="w-5 h-5"/> },
              { title: "Advanced Routing", desc: "Skill-based, VIP, and time-of-day intelligent routing logic to maximize conversions.", icon: <PhoneForwarded className="w-5 h-5"/> },
              { title: "Call Barging & Whisper", desc: "Live monitoring capabilities allowing supervisors to whisper to agents or barge into live calls.", icon: <Headphones className="w-5 h-5"/> },
              { title: "100% Call Recording", desc: "Every interaction is recorded, transcribed, and scored automatically via our AI backend.", icon: <Mic className="w-5 h-5"/> },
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
