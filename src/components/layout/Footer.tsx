import { Hexagon } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[var(--surface-color)] border-t border-[var(--border-color)] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 rounded-lg bg-[var(--color-brand-blue)] flex items-center justify-center text-white">
                 <Hexagon className="w-5 h-5 fill-current" />
               </div>
               <span className="font-display font-bold text-xl tracking-tight">
                 DBS <span className="font-medium text-[var(--text-muted)]">Mintek</span>
               </span>
            </div>
             <p className="text-[var(--text-muted)] leading-relaxed max-w-sm mb-8">
               The ultimate AI-powered Contact Center ecosystem. Transforming customer conversations into measurable business growth.
             </p>
             <div className="flex gap-4">
               {/* Social placeholders */}
               {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="w-10 h-10 rounded-full bg-[var(--bg-color)] border border-[var(--border-color)] flex items-center justify-center hover:border-[var(--color-brand-blue)] transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-[var(--text-muted)] rounded-sm opacity-50" />
                 </div>
               ))}
             </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-[var(--text-muted)] flex flex-col">
              <Link to="/platform/dialer" className="hover:text-[var(--color-brand-blue)] transition-colors">Omnichannel Dialer</Link>
              <Link to="/platform/crm" className="hover:text-[var(--color-brand-blue)] transition-colors">Enterprise CRM</Link>
              <Link to="/ai" className="hover:text-[var(--color-brand-blue)] transition-colors">AI Operations</Link>
              <Link to="/platform/workflows" className="hover:text-[var(--color-brand-blue)] transition-colors">Visual Workflows</Link>
              <Link to="/platform/multi-tenant" className="hover:text-[var(--color-brand-blue)] transition-colors">Multi-Tenant SaaS</Link>
              <Link to="/platform/analytics" className="hover:text-[var(--color-brand-blue)] transition-colors">Analytics Hub</Link>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Solutions</h4>
            <ul className="space-y-4 text-sm text-[var(--text-muted)] flex flex-col">
              {['Inbound Support', 'Outbound Sales', 'Lead Generation', 'Debt Collection', 'BPO Services', 'Technical Support'].map(l => (
                <Link key={l} to="/solutions" className="hover:text-[var(--color-brand-blue)] transition-colors">{l}</Link>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-[var(--text-muted)]">
              {['About Us', 'Careers', 'Leadership', 'Contact', 'Partners', 'Legal & Security'].map(l => (
                <li key={l}><a href="#" className="hover:text-[var(--color-brand-blue)] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} DBS Mintek PVT ltd. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-[var(--text-color)]">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--text-color)]">Terms of Service</a>
            <a href="#" className="hover:text-[var(--text-color)]">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
