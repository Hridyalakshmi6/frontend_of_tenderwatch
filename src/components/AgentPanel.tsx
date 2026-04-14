import { Terminal, Send, X, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

interface Message {
  role: 'system' | 'user' | 'agent';
  content: string;
  timestamp?: string;
}

export default function AgentPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [messages] = useState<Message[]>([
    { role: 'system', content: 'Connection established via SECURE_CHANNEL_9' },
    { role: 'system', content: 'Neural weights loaded. 98.4% Precision.' },
    { role: 'user', content: 'Analyze top three tenders for mechanical fit.' },
    { role: 'agent', content: 'Analysis complete. Top matches: TW-9023 (92%), TW-1104 (88%), TW-2291 (81%). Suggest immediate review of TW-9023.' },
    { role: 'user', content: 'Assign to Assessment team.' },
    { role: 'agent', content: 'Successfully assigned tender TW-9023 to Assessment. Notification sent to Team Lead Sarah.' },
  ]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed right-0 top-0 h-full w-full md:w-96 bg-agent-bg shadow-[-10px_0_30px_rgba(0,0,0,0.15)] flex flex-col z-[60] border-l border-agent-green/20"
        >
          <div className="p-6 border-b border-agent-green/20 relative overflow-hidden">
            <div className="flex items-center justify-between z-10 relative">
              <div>
                <h2 className="text-agent-green font-mono font-bold text-lg tracking-tight flex items-center gap-2">
                  <Terminal size={18} />
                  TenderWatch AI Agent
                </h2>
                <p className="text-agent-green/40 font-mono text-[10px] uppercase tracking-[0.2em]">
                  AI Logic Engine
                </p>
              </div>
              <button 
                onClick={onClose}
                className="text-agent-green/60 hover:text-agent-green transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="absolute inset-0 bg-linear-to-b from-agent-green/5 to-transparent opacity-30 pointer-events-none" />
          </div>

          <div className="flex-1 overflow-y-auto p-6 font-mono text-sm leading-relaxed no-scrollbar space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className="space-y-1">
                {msg.role === 'system' && (
                  <p className="text-agent-green/40">[SYSTEM]: {msg.content}</p>
                )}
                {msg.role === 'user' && (
                  <div className="flex gap-2 text-agent-green/60">
                    <span className="shrink-0 font-bold">User:</span>
                    <span>{msg.content}</span>
                  </div>
                )}
                {msg.role === 'agent' && (
                  <div className="flex gap-2 text-agent-green">
                    <span className="shrink-0 font-bold">Agent:</span>
                    <span className="bg-agent-green/5 border-l-2 border-agent-green px-2 py-1 block">
                      {msg.content}
                    </span>
                  </div>
                )}
              </div>
            ))}
            <div className="flex gap-2 text-agent-green">
              <span className="shrink-0 font-bold">Agent:</span>
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-2 h-4 bg-agent-green align-middle"
              />
            </div>
          </div>

          <div className="p-6 bg-slate-900/50 border-t border-agent-green/20">
            <div className="relative group">
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-agent-green font-bold">&gt;</div>
              <input 
                className="w-full bg-white/5 border-none focus:ring-0 text-agent-green font-mono placeholder:text-agent-green/20 p-2 rounded backdrop-blur-sm transition-all"
                placeholder="Type command..."
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-agent-green/60 hover:text-agent-green">
                <Send size={16} />
              </button>
            </div>
            <div className="mt-4 flex justify-between items-center px-1">
              <span className="text-[10px] text-agent-green/30 font-mono">ENCRYPTED_SESSION_STABLE</span>
              <div className="flex gap-3">
                <Bot size={14} className="text-agent-green/30 cursor-pointer hover:text-agent-green" />
                <User size={14} className="text-agent-green/30 cursor-pointer hover:text-agent-green" />
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
