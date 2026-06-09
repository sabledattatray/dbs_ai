import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Industries } from './pages/Industries';
import { Contact } from './pages/Contact';
import { Solutions } from './pages/Solutions';
import { AIFeatures } from './pages/AIFeatures';
import { Resources } from './pages/Resources';
import { Pricing } from './pages/Pricing';
import { Login } from './pages/Login';
import { OmnichannelDialer } from './pages/OmnichannelDialer';
import { EnterpriseCRM } from './pages/EnterpriseCRM';
import { VisualWorkflows } from './pages/VisualWorkflows';
import { MultiTenantSaaS } from './pages/MultiTenantSaaS';
import { AnalyticsHub } from './pages/AnalyticsHub';
import { AdminDashboard } from './pages/dashboards/AdminDashboard';
import { AgentPortal } from './pages/dashboards/AgentPortal';

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="dbs-mintek-theme">
      <Router>
        <div className="min-h-screen bg-[var(--bg-color)] font-sans antialiased selection:bg-[var(--color-brand-cyan)] selection:text-white flex flex-col">
          <Navbar />
          
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/ai" element={<AIFeatures />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/platform/dialer" element={<OmnichannelDialer />} />
              <Route path="/platform/crm" element={<EnterpriseCRM />} />
              <Route path="/platform/workflows" element={<VisualWorkflows />} />
              <Route path="/platform/multi-tenant" element={<MultiTenantSaaS />} />
              <Route path="/platform/analytics" element={<AnalyticsHub />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/agent-portal" element={<AgentPortal />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}
