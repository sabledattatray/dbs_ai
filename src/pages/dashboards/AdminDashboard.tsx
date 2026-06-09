import { motion } from 'motion/react';
import { Shield, Key, Database, Activity, Monitor, KeyRound } from 'lucide-react';

export function AdminDashboard() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-[var(--surface-color)]">
      <div className="flex h-[calc(100vh-6rem)]">
        {/* Sidebar */}
        <div className="w-64 glass border-r border-[var(--border-color)] h-full p-4 flex flex-col gap-2">
           <div className="text-xs uppercase tracking-widest font-bold text-[var(--text-muted)] mt-4 mb-2 px-2">Super Admin</div>
           {[
             { name: "Tenants Matrix", icon: <Database className="w-4 h-4"/>, active: true },
             { name: "Global Security", icon: <Shield className="w-4 h-4"/>, active: false },
             { name: "Licensing & SLA", icon: <KeyRound className="w-4 h-4"/>, active: false },
             { name: "System Health", icon: <Monitor className="w-4 h-4"/>, active: false },
             { name: "Audit Logs", icon: <Activity className="w-4 h-4"/>, active: false },
           ].map((item, i) => (
             <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${item.active ? 'bg-[var(--color-brand-blue)] text-white' : 'text-[var(--text-muted)] hover:bg-[var(--bg-color)]'}`}>
               {item.icon} {item.name}
             </div>
           ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="flex justify-between items-center mb-8 border-b border-[var(--border-color)] pb-4">
             <h1 className="text-2xl font-display font-bold">Tenants Matrix Overview</h1>
             <button className="px-4 py-2 bg-[var(--color-brand-blue)] text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-500/20">
               + Provision New Tenant
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
             {[
               { title: "Total Active Tenants", val: "1,248" },
               { title: "Global Infrastructure Status", val: "99.99% UP", color: "text-emerald-500" },
               { title: "Total Peak Concurrency", val: "45,210" },
               { title: "API Compliance Rate", val: "100%", color: "text-blue-500" },
             ].map((stat, i) => (
               <div key={i} className="glass-card p-6 rounded-xl border border-[var(--border-color)] shadow-sm">
                 <div className="text-xs uppercase tracking-widest font-bold text-[var(--text-muted)] mb-2">{stat.title}</div>
                 <div className={`text-3xl font-display font-bold ${stat.color || ''}`}>{stat.val}</div>
               </div>
             ))}
          </div>

          <div className="glass-card border border-[var(--border-color)] rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b border-[var(--border-color)] bg-[var(--bg-color)]">
              <h3 className="font-bold">Live Tenant Instances</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-[var(--bg-color)]/50 text-[var(--text-muted)] text-xs uppercase tracking-widest">
                  <tr>
                    <th className="p-4 font-bold">Tenant ID</th>
                    <th className="p-4 font-bold">Organization</th>
                    <th className="p-4 font-bold">Region</th>
                    <th className="p-4 font-bold">Plan</th>
                    <th className="p-4 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-color)]">
                  {[
                    { id: "TNT-001X", org: "Globex Corp", region: "us-east-1", plan: "Enterprise AI", status: "Active" },
                    { id: "TNT-089A", org: "Initech CRM", region: "eu-central", plan: "Professional", status: "Active" },
                    { id: "TNT-992B", org: "Umbrella Health", region: "ap-south-1", plan: "Enterprise Custom", status: "Maintenance" },
                    { id: "TNT-441F", org: "Stark Industries", region: "us-west-2", plan: "Enterprise AI", status: "Active" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-[var(--bg-color)]/20 transition-colors">
                      <td className="p-4 font-mono font-medium">{row.id}</td>
                      <td className="p-4 font-bold">{row.org}</td>
                      <td className="p-4 text-[var(--text-muted)]">{row.region}</td>
                      <td className="p-4">{row.plan}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 text-xs rounded-full inline-flex ${row.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
