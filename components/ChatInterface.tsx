
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Brain, Paperclip, MoreHorizontal, Bot, ExternalLink, Globe } from 'lucide-react';
import { Message, MessageRole } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface MessageWithSources extends Message {
  sources?: Array<{ title: string; uri: string }>;
}

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<MessageWithSources[]>([
    {
      id: '1',
      role: MessageRole.ASSISTANT,
      content: 'Hello! I am Nova, the core intelligence for your platform. How can I help you today?',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: MessageWithSources = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // Use pro model with search for full responses
      const response = await sendMessageToGemini([...messages, userMessage]);
      
      const assistantMsg: MessageWithSources = {
        id: (Date.now() + 1).toString(),
        role: MessageRole.ASSISTANT,
        content: response.text,
        sources: response.sources,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Error in chat:', error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: MessageRole.ASSISTANT,
        content: 'Sorry, I encountered an error. Please check your system connection.',
        timestamp: Date.now()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <Bot size={22} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Nova Intelligence</h2>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              <span className="text-xs text-slate-500">Live - Google Search Enabled</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === MessageRole.USER ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[85%] ${msg.role === MessageRole.USER ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                msg.role === MessageRole.USER ? 'bg-indigo-600 text-white ml-3' : 'bg-slate-200 text-slate-600 mr-3'
              }`}>
                {msg.role === MessageRole.USER ? <User size={16} /> : <Brain size={16} />}
              </div>
              <div className="space-y-3">
                <div className={`p-4 rounded-2xl shadow-sm border ${
                  msg.role === MessageRole.USER 
                    ? 'bg-indigo-600 text-white border-indigo-500 rounded-tr-none' 
                    : 'bg-white text-slate-700 border-slate-200 rounded-tl-none'
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  <span className={`text-[10px] mt-2 block ${msg.role === MessageRole.USER ? 'text-indigo-200' : 'text-slate-400'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                
                {/* Grounding Sources */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {msg.sources.map((source, idx) => (
                      <a 
                        key={idx}
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center px-3 py-1.5 bg-white border border-slate-200 rounded-full text-[11px] text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        <Globe size={12} className="mr-1.5 text-indigo-500" />
                        <span className="truncate max-w-[150px]">{source.title}</span>
                        <ExternalLink size={10} className="ml-1.5 opacity-50" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start">
             <div className="flex flex-row">
               <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center bg-slate-200 text-slate-600 mr-3 animate-pulse">
                 <Brain size={16} />
               </div>
               <div className="p-4 rounded-2xl bg-white border border-slate-200 rounded-tl-none">
                 <div className="flex items-center space-x-2">
                   <div className="flex space-x-1">
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100"></div>
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200"></div>
                   </div>
                   <span className="text-xs text-slate-400 italic">Thinking and researching...</span>
                 </div>
               </div>
             </div>
           </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-100 bg-white">
        <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all duration-200">
          <button className="p-2 text-slate-400 hover:text-slate-600">
            <Paperclip size={20} />
          </button>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything (Search is enabled)..." 
            className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 py-2"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className={`p-2 rounded-lg transition-all ${
              input.trim() && !isTyping ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-2">
          Nova AI utilizes multi-modal reasoning and live web verification.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
