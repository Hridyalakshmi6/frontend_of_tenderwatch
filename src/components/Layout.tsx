import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '@/src/components/Sidebar';
import TopBar from '@/src/components/TopBar';
import AgentPanel from '@/src/components/AgentPanel';
import { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';
import { motion } from 'motion/react';

export default function Layout() {
  const [isAgentOpen, setIsAgentOpen] = useState(false);
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard Overview';
      case '/digest': return 'Morning Digest';
      case '/inbox': return 'Inbox Staging';
      case '/offline-tenders': return 'Offline Tender Management';
      case '/rejected': return 'Rejected Tenders Audit';
      case '/master-list': return 'Master List';
      case '/live-projects': return 'Live Projects Tracker';
      case '/history': return 'Company Profile & History';
      case '/agent': return 'Agent Console';
      case '/settings': return 'Settings';
      default: return 'TenderWatch';
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-surface">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 relative">
        <TopBar title={getTitle()} />
        
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <Outlet />
        </div>

        {/* Floating Agent Trigger */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAgentOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 primary-gradient text-white flex items-center justify-center rounded-full shadow-2xl z-50 group"
          title="Agent Console"
        >
          <Bot size={28} className="group-hover:rotate-12 transition-transform" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-agent-green rounded-full border-2 border-white animate-pulse" />
        </motion.button>

        <AgentPanel isOpen={isAgentOpen} onClose={() => setIsAgentOpen(false)} />
      </main>
    </div>
  );
}
