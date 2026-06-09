import { motion } from 'motion/react';
import { HeartPulse, Building, Plane, Truck, Landmark, ShieldAlert, GraduationCap, MonitorSmartphone } from 'lucide-react';

export function Industries() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 tracking-tight">Industries We Serve</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto mb-12">
            Specialized compliance and routing architectures tailored for your industry's exact regulatory requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-center">
          {[
            { title: "Healthcare", icon: <HeartPulse className="w-8 h-8"/>, color: "text-rose-500" },
            { title: "Banking & Finance", icon: <Landmark className="w-8 h-8"/>, color: "text-emerald-500" },
            { title: "Insurance", icon: <ShieldAlert className="w-8 h-8"/>, color: "text-blue-500" },
            { title: "Real Estate", icon: <Building className="w-8 h-8"/>, color: "text-amber-500" },
            { title: "Travel & Hospitality", icon: <Plane className="w-8 h-8"/>, color: "text-cyan-500" },
            { title: "Logistics", icon: <Truck className="w-8 h-8"/>, color: "text-orange-500" },
            { title: "Education", icon: <GraduationCap className="w-8 h-8"/>, color: "text-purple-500" },
            { title: "Technology", icon: <MonitorSmartphone className="w-8 h-8"/>, color: "text-indigo-500" },
          ].map((ind, i) => (
            <div key={i} className="glass-card p-6 flex flex-col items-center justify-center gap-4 hover:border-white/20 transition-colors cursor-pointer group">
               <div className={`${ind.color} group-hover:scale-110 transition-transform`}>
                 {ind.icon}
               </div>
               <span className="font-display font-medium">{ind.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
