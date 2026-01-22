
import React, { useState } from 'react';
import { Shield, Cpu, Bell, Globe, Save, RefreshCw } from 'lucide-react';

const Settings: React.FC = () => {
  const [model, setModel] = useState('gemini-3-pro-preview');

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Platform Settings</h1>
        <p className="text-slate-500">Configure your global AI parameters and security protocols.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50/50 p-6">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center">
            <Cpu className="mr-2 text-indigo-600" size={20} />
            Model Configuration
          </h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Primary Reasoning Model</label>
              <select 
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="gemini-3-pro-preview">Nova Pro (Gemini 3 Pro)</option>
                <option value="gemini-3-flash-preview">Nova Lite (Gemini 3 Flash)</option>
                <option value="custom">Custom Deployment</option>
              </select>
              <p className="text-xs text-slate-500">Pro model recommended for complex reasoning and search grounding.</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Temperature (Creativity)</label>
              <input type="range" className="w-full accent-indigo-600" min="0" max="1" step="0.1" defaultValue="0.7" />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase">
                <span>Precise</span>
                <span>Creative</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 bg-slate-50/50 p-6">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center">
            <Shield className="mr-2 text-emerald-600" size={20} />
            Privacy & Safety
          </h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-slate-900">Sensitive Data Filtering</p>
              <p className="text-sm text-slate-500">Automatically redact PII from chat logs.</p>
            </div>
            <div className="w-12 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-slate-900">Grounding Verification</p>
              <p className="text-sm text-slate-500">Cross-reference AI claims with multiple web sources.</p>
            </div>
            <div className="w-12 h-6 bg-slate-200 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button className="px-6 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors">
          Reset to Defaults
        </button>
        <button className="px-6 py-2.5 rounded-xl text-sm font-medium bg-indigo-600 text-white shadow-lg shadow-indigo-100 flex items-center">
          <Save size={18} className="mr-2" />
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default Settings;
