import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export function Contact() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-16"
        >
          <div>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 tracking-tight">Let's Talk Growth.</h1>
            <p className="text-xl text-[var(--text-muted)] mb-12 leading-relaxed">
              Ready to transform your contact center operations? Our architecture specialists are standing by to design your custom deployment.
            </p>

            <div className="space-y-8">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-brand-cyan)]">
                   <Phone className="w-5 h-5" />
                 </div>
                 <div>
                   <div className="text-sm text-[var(--text-muted)] uppercase tracking-widest font-bold">Sales & Support</div>
                   <div className="font-display text-xl">+1 (800) 555-0199</div>
                 </div>
               </div>
               
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-brand-blue)]">
                   <Mail className="w-5 h-5" />
                 </div>
                 <div>
                   <div className="text-sm text-[var(--text-muted)] uppercase tracking-widest font-bold">Email Us</div>
                   <div className="font-display text-xl">hello@dbsmintek.com</div>
                 </div>
               </div>

               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--color-brand-green)]">
                   <MapPin className="w-5 h-5" />
                 </div>
                 <div>
                   <div className="text-sm text-[var(--text-muted)] uppercase tracking-widest font-bold">Global HQ</div>
                   <div className="font-display text-xl">100 Tech Center Drive, NY 10001</div>
                 </div>
               </div>
            </div>
          </div>

          <div className="glass-card p-8 relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[var(--color-brand-blue)] rounded-full mix-blend-screen opacity-20 blur-xl pointer-events-none" />
            <form className="space-y-6 relative z-10" onSubmit={e => e.preventDefault()}>
               <div className="grid grid-cols-2 gap-6">
                 <div>
                   <label className="block text-xs uppercase tracking-widest font-bold mb-2 opacity-70">First Name</label>
                   <input type="text" className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-cyan)] transition-colors" />
                 </div>
                 <div>
                   <label className="block text-xs uppercase tracking-widest font-bold mb-2 opacity-70">Last Name</label>
                   <input type="text" className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-cyan)] transition-colors" />
                 </div>
               </div>
               <div>
                 <label className="block text-xs uppercase tracking-widest font-bold mb-2 opacity-70">Work Email</label>
                 <input type="email" className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-cyan)] transition-colors" />
               </div>
               <div>
                 <label className="block text-xs uppercase tracking-widest font-bold mb-2 opacity-70">Company Size</label>
                 <select className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-cyan)] transition-colors">
                   <option>1-50 Agents</option>
                   <option>51-200 Agents</option>
                   <option>201-1000 Agents</option>
                   <option>1000+ Agents</option>
                 </select>
               </div>
               <div>
                 <label className="block text-xs uppercase tracking-widest font-bold mb-2 opacity-70">Message</label>
                 <textarea rows={4} className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-brand-cyan)] transition-colors"></textarea>
               </div>
               <button className="w-full py-4 text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-cyan)] text-white hover:opacity-90 flex items-center justify-center gap-2 border-none">
                 <MessageSquare className="w-4 h-4"/> Request Consultation
               </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
