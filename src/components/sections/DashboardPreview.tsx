import { motion } from 'motion/react';
import { Bot, BarChart4, ChevronRight, Zap, Target, LineChart } from 'lucide-react';

export function DashboardPreview() {
  return (
    <section id="ai" className="py-32 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-brand-blue)]/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[var(--color-brand-cyan)]/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          
          <div className="lg:col-span-2 flex flex-col gap-8">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-medium text-sm w-fit">
              <Bot className="w-4 h-4" /> AI Copilot Enabled
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Executive AI Visibility.<br />
              <span className="text-[var(--text-muted)] font-normal text-3xl">Zero Guesswork.</span>
            </h2>
            <p className="text-[var(--text-muted)] text-lg leading-relaxed">
              Our advanced generative AI analyzes 100% of interactions—extracting sentiment, predicting churn, generating instant QA scores, and providing live coaching to agents on the floor.
            </p>

            <div className="space-y-4 pt-4">
              {[
                { title: 'Generative Call Summaries', icon: <Zap className="w-5 h-5 text-yellow-500" /> },
                { title: 'Live Intent Prediction', icon: <Target className="w-5 h-5 text-red-500" /> },
                { title: 'Automated 100% QA Scoring', icon: <LineChart className="w-5 h-5 text-emerald-500" /> },
              ].map((item, i) => (
                 <div key={i} className="flex items-center gap-4 glass-card p-4 rounded-xl">
                    <div className="p-2 bg-[var(--bg-color)] rounded-lg shadow-sm border border-[var(--border-color)]">
                      {item.icon}
                    </div>
                    <span className="font-medium">{item.title}</span>
                 </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative p-2 rounded-3xl bg-gradient-to-br from-[var(--color-brand-cyan)] to-[var(--color-brand-blue)] shadow-2xl shadow-blue-500/20"
            >
              <div className="bg-[var(--surface-color)] rounded-2xl overflow-hidden border border-white/10 relative">
                {/* Dashboard Top Bar */}
                <div className="h-14 border-b border-[var(--border-color)] flex items-center px-6 justify-between bg-[var(--bg-color)]/50 backdrop-blur-md">
                  <div className="flex gap-4">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-muted)]">
                    <BarChart4 className="w-4 h-4" /> Global Analytics
                  </div>
                </div>

                {/* Dashboard Inner Context */}
                <div className="p-6 grid gap-6">
                  <div className="flex justify-between items-end">
                     <div>
                       <div className="text-sm text-[var(--text-muted)] mb-1">Total Pipeline Revenue (AI Verified)</div>
                       <div className="font-display text-4xl font-bold flex items-center gap-4">
                         $124.5M 
                         <span className="text-sm px-2 py-1 bg-green-500/20 text-green-600 rounded-md flex items-center font-sans tracking-wide">
                           +14.2% YoY
                         </span>
                       </div>
                     </div>
                     <button className="text-sm font-medium text-[var(--color-brand-blue)] flex items-center hover:underline">
                       View Report <ChevronRight className="w-4 h-4"/>
                     </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { l: "Agent Efficiency", v: "94%", c: "text-[var(--color-brand-blue)]", bg: "bg-[var(--color-brand-blue)]" },
                      { l: "Customer CSAT", v: "4.9/5", c: "text-emerald-500", bg: "bg-emerald-500" },
                      { l: "AI Resolution", v: "42%", c: "text-purple-500", bg: "bg-purple-500" },
                    ].map((stat, i) => (
                      <div key={i} className="glass-card p-4 rounded-xl border border-[var(--border-color)]">
                         <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2 font-semibold">
                           {stat.l}
                         </div>
                         <div className={`text-2xl font-bold ${stat.c} mb-3`}>{stat.v}</div>
                         <div className="w-full h-1.5 bg-[var(--border-color)] rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             whileInView={{ width: stat.v }}
                             viewport={{ once: true }}
                             transition={{ duration: 1.5, delay: 0.5 }}
                             className={`h-full ${stat.bg}`}
                           />
                         </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Fake Graph Area */}
                  <div className="h-48 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)]/50 p-4 relative overflow-hidden flex items-end gap-1">
                     {/* Decorative graph bars */}
                     {Array.from({length: 40}).map((_, i) => (
                       <motion.div
                         key={i}
                         className="flex-1 rounded-t-sm bg-gradient-to-t from-[var(--color-brand-blue)]/50 to-[var(--color-brand-cyan)]/20"
                         initial={{ height: "10%" }}
                         whileInView={{ height: `${Math.random() * 80 + 20}%` }}
                         viewport={{ once: true }}
                         transition={{ duration: 1, delay: i * 0.05 }}
                       />
                     ))}
                     
                     {/* Floating AI tooltip */}
                     <div className="absolute top-4 right-4 glass px-4 py-2 rounded-lg border-purple-500/30 flex items-center gap-2 shadow-xl shadow-purple-500/10">
                        <Bot className="w-4 h-4 text-purple-500" />
                        <span className="text-xs font-medium text-[var(--text-color)]">Volume spike detected at 14:00</span>
                     </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
