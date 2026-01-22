import React from 'react';
// Fixed: Added Cpu to the lucide-react import
import { ExternalLink, Globe, Smartphone, MessageCircle, Github, Slack, Database, Cpu } from 'lucide-react';

const integrations = [
  { name: 'Web Widget', icon: <Globe />, type: 'Web', status: 'active', users: '124k' },
  { name: 'Slack Bot', icon: <Slack />, type: 'Collaboration', status: 'active', users: '2.5k' },
  { name: 'iOS App', icon: <Smartphone />, type: 'Mobile', status: 'pending', users: '-' },
  { name: 'Discord Hub', icon: <MessageCircle />, type: 'Social', status: 'active', users: '45k' },
  { name: 'Database Connector', icon: <Database />, type: 'System', status: 'inactive', users: '-' },
  { name: 'Github CI/CD', icon: <Github />, type: 'DevOps', status: 'active', users: '12' },
];

const Integrations: React.FC = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Multi-Platform Deployment</h1>
          <p className="text-slate-500">Manage where your AI assistant lives and how it interacts.</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors">
          Add New Deployment
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((app) => (
          <div key={app.name} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-6">
              <div className="p-3 bg-slate-50 rounded-2xl text-slate-700 group-hover:text-indigo-600 transition-colors">
                {React.cloneElement(app.icon as React.ReactElement, { size: 24 })}
              </div>
              <div className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                app.status === 'active' ? 'bg-emerald-50 text-emerald-600' :
                app.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-400'
              }`}>
                {app.status}
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-slate-900 mb-1">{app.name}</h3>
            <p className="text-sm text-slate-500 mb-6">{app.type} Platform Integration</p>
            
            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Active Users</p>
                <p className="text-sm font-semibold text-slate-900">{app.users}</p>
              </div>
              <button className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700">
                Manage <ExternalLink size={14} className="ml-1.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Enterprise Machine Learning API</h2>
          <p className="text-indigo-100 mb-8 leading-relaxed">
            Need more control? Access our platform via the Core API to integrate with custom applications, training pipelines, and large-scale data workflows.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
              Read API Documentation
            </button>
            <button className="bg-indigo-800/50 text-white px-6 py-3 rounded-xl font-bold border border-indigo-700/50 hover:bg-indigo-800 transition-colors">
              Get API Key
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <Cpu size={200} />
        </div>
      </div>
    </div>
  );
};

export default Integrations;