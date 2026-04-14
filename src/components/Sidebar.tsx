import { 
  LayoutDashboard, 
  Inbox, 
  ListTodo, 
  Bot, 
  Settings, 
  HelpCircle, 
  LogOut,
  History,
  XCircle,
  Construction,
  Newspaper,
  Sun
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/context/AuthContext';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Sun, label: 'Morning Digest', path: '/digest' },
  { icon: Inbox, label: 'Inbox', path: '/inbox' },
  { icon: Newspaper, label: 'Offline Tenders', path: '/offline-tenders' },
  { icon: XCircle, label: 'Rejected', path: '/rejected' },
  { icon: ListTodo, label: 'Master List', path: '/master-list' },
  { icon: Construction, label: 'Live Projects', path: '/live-projects' },
  { icon: History, label: 'Company History', path: '/history' },
  { icon: Bot, label: 'Agent', path: '/agent' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="flex flex-col h-screen p-4 space-y-2 bg-surface-container-low border-r border-outline-variant/10 w-64 shrink-0">
      <div className="mb-8 px-2 py-4">
        <h1 className="text-lg font-black text-primary font-headline">TenderWatch</h1>
        <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest mt-1">
          Intelligent Curator
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto no-scrollbar pr-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
              isActive 
                ? "bg-white text-primary shadow-sm font-bold translate-x-1" 
                : "text-on-surface-variant hover:text-primary hover:bg-white/50 hover:translate-x-1"
            )}
          >
            <item.icon size={20} />
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-4 mt-4 border-t border-outline-variant/10 space-y-1 shrink-0">
        <NavLink
          to="/help"
          className={({ isActive }) => cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
            isActive 
              ? "bg-white text-primary shadow-sm font-bold translate-x-1" 
              : "text-on-surface-variant hover:text-primary hover:bg-white/50 hover:translate-x-1"
          )}
        >
          <HelpCircle size={20} />
          <span className="text-sm font-medium">Help</span>
        </NavLink>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-error hover:bg-error-container/10 rounded-lg transition-all"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
