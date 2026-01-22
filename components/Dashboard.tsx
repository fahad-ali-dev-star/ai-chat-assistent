import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
// Fixed: Added MessageSquare and Layers to the lucide-react import
import { TrendingUp, Users, Zap, ShieldCheck, MessageSquare, Layers } from 'lucide-react';

const analyticsData = [
  { name: 'Mon', tokens: 4000, latency: 240, active: 1200 },
  { name: 'Tue', tokens: 3000, latency: 198, active: 2100 },
  { name: 'Wed', tokens: 2000, latency: 210, active: 2290 },
  { name: 'Thu', tokens: 2780, latency: 390, active: 2000 },
  { name: 'Fri', tokens: 1890, latency: 480, active: 2181 },
  { name: 'Sat', tokens: 2390, latency: 380, active: 2500 },
  { name: 'Sun', tokens: 3490, latency: 430, active: 2100 },
];

const modelDistribution = [
  { name: 'Gemini 3 Flash', value: 65, color: '#4f46e5' },
  { name: 'Gemini 3 Pro', value: 25, color: '#818cf8' },
  { name: 'Custom LLM', value: 10, color: '#c7d2fe' },
];

const StatCard: React.FC<{ label: string; value: string; change: string; icon: React.ReactNode; color: string }> = ({ label, value, change, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
      <span className="text-emerald-600 text-sm font-medium bg-emerald-50 px-2 py-1 rounded-lg">{change}</span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{label}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Platform Overview</h1>
        <p className="text-slate-500">Real-time performance metrics and machine learning health.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Interactions" 
          value="1.2M" 
          change="+12.5%" 
          icon={<MessageSquare className="text-indigo-600" size={24} />} 
          color="bg-indigo-50"
        />
        <StatCard 
          label="Avg. Response Time" 
          value="180ms" 
          change="-4.3%" 
          icon={<Zap className="text-amber-600" size={24} />} 
          color="bg-amber-50"
        />
        <StatCard 
          label="Active Deployments" 
          value="24" 
          change="+2" 
          icon={<Layers className="text-blue-600" size={24} />} 
          color="bg-blue-50"
        />
        <StatCard 
          label="System Safety" 
          value="99.9%" 
          change="Stable" 
          icon={<ShieldCheck className="text-emerald-600" size={24} />} 
          color="bg-emerald-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Token Usage Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-900">Inference Volume</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="tokens" 
                  stroke="#4f46e5" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorTokens)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-6">Model Distribution</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelDistribution} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={100} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                  {modelDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 mt-6">
            {modelDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;