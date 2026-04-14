import { Calendar, Timer } from 'lucide-react';

interface TopBarProps {
  title: string;
}

export default function TopBar({ title }: TopBarProps) {
  return (
    <header className="flex justify-between items-center px-8 py-4 w-full border-b border-outline-variant/10 bg-white sticky top-0 z-40">
      <div className="flex items-baseline space-x-4">
        <h2 className="text-xl font-bold tracking-tight text-primary font-headline">{title}</h2>
        <span className="text-xs font-medium text-on-surface-variant uppercase tracking-widest">
          {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </span>
      </div>

      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-2 text-primary font-bold">
          <Timer size={18} />
          <span className="text-sm font-mono">9AM Digest Countdown: 02:14:45</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
            <Calendar size={20} />
          </button>
          <div className="h-8 w-8 rounded-full bg-primary-container flex items-center justify-center text-white text-xs font-bold overflow-hidden">
            <img 
              src="https://picsum.photos/seed/user/100/100" 
              alt="User" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
