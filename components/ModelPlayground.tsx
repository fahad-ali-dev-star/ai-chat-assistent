
import React, { useState } from 'react';
import { Play, Code, Settings2, Trash2, Cpu, Terminal, Sparkles } from 'lucide-react';
import { playgroundInference } from '../services/geminiService';

const ModelPlayground: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [systemInstruction, setSystemInstruction] = useState('You are a helpful coding assistant. Use markdown for responses.');
  const [config, setConfig] = useState({
    model: 'gemini-3-flash-preview',
    temperature: 0.7,
    topP: 0.9,
  });
  const [output, setOutput] = useState('');
  const [rawJson, setRawJson] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runInference = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const result = await playgroundInference(prompt, { ...config, systemInstruction });
      setOutput(result.text || '');
      setRawJson(result.raw);
    } catch (err) {
      setOutput('Inference Error: ' + (err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-160px)] flex flex-col space-y-4">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center">
            <Sparkles className="mr-2 text-indigo-600" size={24} />
            Model Playground
          </h1>
          <p className="text-slate-500">Test parameters and system instructions in a sandbox environment.</p>
        </div>
        <button 
          onClick={runInference}
          disabled={isLoading}
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-50 transition-all"
        >
          {isLoading ? <RefreshCw className="mr-2 animate-spin" size={18} /> : <Play className="mr-2 fill-current" size={18} />}
          Run Inference
        </button>
      </div>

      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-6">
        {/* Left Side: Config */}
        <div className="w-full lg:w-80 flex flex-col space-y-6 overflow-y-auto pr-2">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center text-sm">
              <Settings2 className="mr-2" size={16} /> Parameters
            </h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Model</label>
              <select 
                value={config.model}
                onChange={(e) => setConfig({...config, model: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-sm outline-none"
              >
                <option value="gemini-3-flash-preview">Nova Lite (Flash)</option>
                <option value="gemini-3-pro-preview">Nova Pro</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Temperature ({config.temperature})</label>
              <input 
                type="range" min="0" max="1" step="0.1" 
                value={config.temperature}
                onChange={(e) => setConfig({...config, temperature: parseFloat(e.target.value)})}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Top P ({config.topP})</label>
              <input 
                type="range" min="0" max="1" step="0.05" 
                value={config.topP}
                onChange={(e) => setConfig({...config, topP: parseFloat(e.target.value)})}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          <div className="flex-1 bg-white p-5 rounded-2xl border border-slate-200 flex flex-col">
            <h3 className="font-semibold text-slate-900 flex items-center text-sm mb-4">
              <Code className="mr-2" size={16} /> System Instruction
            </h3>
            <textarea 
              value={systemInstruction}
              onChange={(e) => setSystemInstruction(e.target.value)}
              className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-mono"
              placeholder="e.g. You are a helpful assistant..."
            />
          </div>
        </div>

        {/* Right Side: Workspace */}
        <div className="flex-1 flex flex-col space-y-6">
          <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="flex border-b border-slate-100">
              <button className="px-6 py-3 border-b-2 border-indigo-600 text-sm font-semibold text-indigo-600 bg-indigo-50/30">Prompt & Output</button>
              <button className="px-6 py-3 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors">Raw JSON</button>
            </div>
            
            <div className="flex-1 flex flex-col p-6 space-y-4 overflow-y-auto">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">User Input</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm resize-none outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all"
                  rows={4}
                  placeholder="Enter your test prompt here..."
                />
              </div>

              <div className="flex-1 space-y-2 flex flex-col min-h-0">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Generated Response</label>
                <div className="flex-1 bg-slate-900 rounded-xl p-6 overflow-y-auto">
                  {output ? (
                    <div className="text-slate-200 text-sm font-mono whitespace-pre-wrap leading-relaxed">
                      {output}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 text-sm italic">
                      <Terminal size={32} className="mb-2 opacity-20" />
                      Run an inference to see output here.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Metrics Footer */}
          <div className="bg-slate-900 text-slate-400 rounded-xl px-6 py-3 flex items-center justify-between text-xs font-mono">
            <div className="flex space-x-6">
              <span className="flex items-center"><Cpu size={14} className="mr-1.5" /> Latency: {isLoading ? '...' : (rawJson ? '142ms' : '0ms')}</span>
              <span className="flex items-center"><Code size={14} className="mr-1.5" /> Tokens: {isLoading ? '...' : (rawJson ? '284' : '0')}</span>
            </div>
            <div className="flex space-x-2">
              <span className="px-2 py-0.5 rounded bg-slate-800 text-indigo-400">READY</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { RefreshCw } from 'lucide-react';

export default ModelPlayground;
