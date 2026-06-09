import { motion } from 'motion/react';
import { Phone, Users, Calendar, Activity, CheckCircle2, AlertCircle } from 'lucide-react';

export function AgentPortal() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-[var(--surface-color)]">
      <div className="flex h-[calc(100vh-6rem)] max-w-screen-2xl mx-auto">
        {/* Softphone Sidebar */}
        <div className="w-80 glass border border-[var(--border-color)] h-full rounded-2xl m-4 flex flex-col overflow-hidden shadow-2xl">
          <div className="bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-cyan)] p-6 text-white text-center">
            <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center backdrop-blur-sm border border-white/30">
               <span className="text-2xl font-bold">AS</span>
            </div>
            <h2 className="font-bold text-lg">Alex Smith</h2>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full mt-2 uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              Ready
            </div>
          </div>
          
          <div className="p-6 flex-1 flex flex-col justify-center">
             <div className="text-center mb-8">
               <div className="text-[var(--text-muted)] text-sm mb-2">Current Active Call</div>
               <div className="font-display text-3xl font-bold text-[var(--color-text)]">00:00:00</div>
             </div>

             <div className="grid grid-cols-3 gap-3 mb-6">
               {[1,2,3,4,5,6,7,8,9,"*",0,"#"].map(num => (
                 <button key={num} className="h-14 glass-card rounded-xl text-xl font-bold hover:bg-[var(--color-brand-blue)] hover:text-white transition-all shadow-sm">
                   {num}
                 </button>
               ))}
             </div>

             <div className="flex gap-4">
               <button className="flex-1 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-500/20 font-bold transition-all flex items-center justify-center">
                 <Phone className="w-6 h-6 fill-current"/>
               </button>
               <button className="flex-1 py-4 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-lg shadow-red-500/20 font-bold transition-all flex items-center justify-center">
                 <Phone className="w-6 h-6 rotate-[135deg] fill-current"/>
               </button>
             </div>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="flex-1 p-4 grid gap-4 grid-rows-2">
          {/* Top Row: Details & Script */}
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="glass-card border border-[var(--border-color)] rounded-2xl p-6 shadow-sm overflow-hidden flex flex-col">
               <div className="flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-[var(--text-muted)] mb-4">
                 <Users className="w-4 h-4"/> Customer 360
               </div>
               <div className="flex-1 bg-[var(--bg-color)] rounded-xl border border-[var(--border-color)] p-6">
                 <div className="text-center text-[var(--text-muted)] h-full flex items-center justify-center italic text-sm">
                   Awaiting incoming call. Customer profile will populate here.
                 </div>
               </div>
            </div>
            
            <div className="glass-card border border-[var(--border-color)] rounded-2xl p-6 shadow-sm overflow-hidden flex flex-col relative">
               <div className="absolute top-0 right-0 bg-purple-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">AI Guided</div>
               <div className="flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-[var(--text-muted)] mb-4">
                 <Activity className="w-4 h-4 text-purple-500"/> Dynamic Script & Suggestions
               </div>
               <div className="flex-1 bg-[var(--bg-color)] rounded-xl border border-[var(--border-color)] border-dashed p-6 border-purple-500/30">
                  <div className="text-center text-[var(--text-muted)] h-full flex flex-col items-center justify-center text-sm">
                   <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-4">
                     <CheckCircle2 className="w-6 h-6" />
                   </div>
                   Generative AI suggestions will appear based on live transcription tone.
                 </div>
               </div>
            </div>
          </div>

          {/* Bottom Row: History & Metrics */}
          <div className="glass-card border border-[var(--border-color)] rounded-2xl p-6 shadow-sm overflow-hidden">
             <div className="flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-[var(--text-muted)] mb-4">
                 My Performance Today
             </div>
             <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Total Handled", val: "34", icon: <Phone className="w-4 h-4"/> },
                  { label: "Avg Handle Time", val: "04:12", icon: <Activity className="w-4 h-4"/> },
                  { label: "QA Score (AI)", val: "94%", icon: <CheckCircle2 className="w-4 h-4 text-emerald-500"/> },
                  { label: "SLA Warning", val: "0", icon: <AlertCircle className="w-4 h-4 text-red-500"/> },
                ].map((m, i) => (
                  <div key={i} className="bg-[var(--bg-color)] border border-[var(--border-color)] p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-[var(--surface-color)] rounded-lg text-[var(--text-muted)]">{m.icon}</div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider mb-1">{m.label}</div>
                      <div className="text-2xl font-bold font-display">{m.val}</div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
