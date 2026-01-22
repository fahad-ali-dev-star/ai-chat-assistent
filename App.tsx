
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Layers, 
  Settings as SettingsIcon, 
  Cpu, 
  Menu, 
  X, 
  Bell,
  Search,
  User,
  FlaskConical
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import Integrations from './components/Integrations';
import Settings from './components/Settings';
import ModelPlayground from './components/ModelPlayground';

const SidebarItem: React.FC<{ to: string; icon: React.ReactNode; label: string; active: boolean }> = ({ to, icon, label, active }) => (
  <Link 
    to={to} 
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 p-6 shrink-0">
        <div className="flex items-center space-x-3 mb-10 px-2">
          <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-100">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Nova AI</span>
        </div>

        <nav className="flex-1 space-y-1.5">
          <SidebarItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" active={location.pathname === '/'} />
          <SidebarItem to="/chat" icon={<MessageSquare size={20} />} label="AI Chat" active={location.pathname === '/chat'} />
          <SidebarItem to="/playground" icon={<FlaskConical size={20} />} label="Playground" active={location.pathname === '/playground'} />
          <SidebarItem to="/integrations" icon={<Layers size={20} />} label="Deployment" active={location.pathname === '/integrations'} />
        </nav>

        <div className="pt-6 border-t border-slate-200">
          <SidebarItem to="/settings" icon={<SettingsIcon size={20} />} label="Settings" active={location.pathname === '/settings'} />
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white p-6 shadow-xl animate-in slide-in-from-left">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center space-x-3">
                <Cpu className="w-8 h-8 text-indigo-600" />
                <span className="text-xl font-bold text-slate-900">Nova AI</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="text-slate-500" />
              </button>
            </div>
            <nav className="space-y-2">
              <SidebarItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" active={location.pathname === '/'} />
              <SidebarItem to="/chat" icon={<MessageSquare size={20} />} label="AI Chat" active={location.pathname === '/chat'} />
              <SidebarItem to="/playground" icon={<FlaskConical size={20} />} label="Playground" active={location.pathname === '/playground'} />
              <SidebarItem to="/integrations" icon={<Layers size={20} />} label="Deployment" active={location.pathname === '/integrations'} />
              <SidebarItem to="/settings" icon={<SettingsIcon size={20} />} label="Settings" active={location.pathname === '/settings'} />
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-between px-4 lg:px-8 bg-white border-b border-slate-200 shrink-0">
          <button className="lg:hidden p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
          
          <div className="hidden md:flex items-center relative w-96">
            <Search className="absolute left-3 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search platform..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 leading-none">Alex Rivera</p>
                <p className="text-xs text-slate-500 mt-1">Enterprise Admin</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shadow-sm">
                <User size={20} />
              </div>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50">
          {children}
        </section>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chat" element={<ChatInterface />} />
          <Route path="/playground" element={<ModelPlayground />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </AppLayout>
    </HashRouter>
  );
};

export default App;
