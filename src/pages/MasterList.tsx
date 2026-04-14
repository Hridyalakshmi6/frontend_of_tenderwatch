import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical,
  Calendar,
  Star
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const tenders = [
  {
    id: 'TW-2024-8842',
    title: 'Global Infrastructure Refresh - Region 4',
    owner: 'Marcus Thorne',
    unit: 'SALES',
    date: 'Oct 24, 2024',
    status: 'Assigned',
    statusColor: 'bg-blue-100/50 text-blue-700',
    avatar: 'https://picsum.photos/seed/marcus/100/100'
  },
  {
    id: 'TW-2024-9102',
    title: 'Municipal Cloud Integration Framework',
    owner: 'Elena Rodriguez',
    unit: 'DELIVERY',
    date: 'Oct 26, 2024',
    status: 'In Review',
    statusColor: 'bg-purple-100/50 text-purple-700',
    avatar: 'https://picsum.photos/seed/elena/100/100'
  },
  {
    id: 'TW-2024-8431',
    title: 'Secure Endpoint Data Loss Prevention',
    owner: 'Samir Gupta',
    unit: 'PARTNERSHIPS',
    date: 'Oct 28, 2024',
    status: 'Bid Decided',
    statusColor: 'bg-green-100/50 text-green-900',
    avatar: 'https://picsum.photos/seed/samir/100/100'
  },
  {
    id: 'TW-2024-7722',
    title: 'AI-Driven Logistics Optimization Suite',
    owner: 'Ava Lindstrom',
    unit: 'ASSESSMENT',
    date: 'Nov 01, 2024',
    status: 'New',
    statusColor: 'bg-surface-container-high text-on-surface-variant',
    avatar: 'https://picsum.photos/seed/ava/100/100'
  }
];

export default function MasterList() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Filter Bar */}
      <section className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={18} />
          <input 
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 shadow-sm"
            placeholder="Search Master List..."
          />
        </div>
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { label: 'All Business Units', icon: Filter },
            { label: 'Recent Date', icon: Calendar },
            { label: 'Priority', icon: Star },
          ].map((btn) => (
            <button key={btn.label} className="flex items-center space-x-2 px-3 py-2 bg-surface-container-lowest rounded-lg text-sm font-medium text-on-surface-variant hover:bg-surface-container-high transition-colors shadow-sm border border-outline-variant/5">
              <btn.icon size={14} />
              <span>{btn.label}</span>
            </button>
          ))}
        </div>
        <button className="ml-auto primary-gradient text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center space-x-2 shadow-lg hover:opacity-90 transition-all active:scale-95">
          <Plus size={18} />
          <span>Import Tender</span>
        </button>
      </section>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/10">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-container-low sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Tender Title</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Owner</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Business Unit</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Assignment Date</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Bid Status</th>
              <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-low">
            {tenders.map((tender, i) => (
              <motion.tr 
                key={tender.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-surface-bright transition-colors group"
              >
                <td className="px-6 py-4 max-w-xs">
                  <div className="text-sm font-bold text-primary-container font-headline leading-tight group-hover:underline cursor-pointer">
                    {tender.title}
                  </div>
                  <div className="text-[10px] font-mono text-on-surface-variant mt-1">ID: {tender.id}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high border-2 border-white shadow-sm">
                      <img src={tender.avatar} alt={tender.owner} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <span className="text-sm font-medium text-on-surface">{tender.owner}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant rounded-sm text-[10px] font-bold">
                    {tender.unit}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface-variant">{tender.date}</td>
                <td className="px-6 py-4">
                  <span className={cn("px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-tight", tender.statusColor)}>
                    {tender.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-on-surface-variant hover:text-primary transition-colors">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
