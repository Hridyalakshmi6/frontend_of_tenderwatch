import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  Zap, 
  CheckCircle, 
  XCircle, 
  MoreVertical,
  Mail,
  Clock,
  Check
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const tenders = [
  {
    id: 'TEND-2024-MS-001',
    title: 'Skill Development for Rural Youth - Phase IV',
    source: 'GeM Portal',
    type: 'Training',
    sector: 'Education',
    value: '1.2 Cr',
    deadline: '24 Oct, 2024',
    status: 'Pending',
    statusColor: 'bg-amber-50 text-amber-700'
  },
  {
    id: 'TEND-2024-GA-882',
    title: 'State IT Infrastructure Assessment & Audit',
    source: 'CPPP',
    type: 'Assessment',
    sector: 'Govt. Tech',
    value: '45.0 L',
    deadline: '15 Nov, 2024',
    status: 'Relevant',
    statusColor: 'bg-green-50 text-green-700'
  },
  {
    id: 'TEND-2024-DL-105',
    title: 'Digital Literacy Training & Evaluation Program',
    source: 'IREPS',
    type: 'Mixed',
    sector: 'Social Welfare',
    value: '3.4 Cr',
    deadline: '02 Dec, 2024',
    status: 'Skipped',
    statusColor: 'bg-slate-100 text-slate-500'
  },
  {
    id: 'TEND-2024-KM-932',
    title: 'Vocational Center Modernization Project',
    source: 'GeM Portal',
    type: 'Training',
    sector: 'Infrastructure',
    value: '8.2 L',
    deadline: '28 Oct, 2024',
    status: 'Pending',
    statusColor: 'bg-amber-50 text-amber-700'
  }
];

export default function Inbox() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'New Tenders', value: '24', icon: Mail, color: 'text-primary', bg: 'bg-primary/5' },
          { label: 'Pending Review', value: '12', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Relevant Found', value: '08', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
        ].map((stat, i) => (
          <div key={stat.label} className="bg-surface-container-lowest p-4 rounded-xl flex items-center gap-4 shadow-sm">
            <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", stat.bg, stat.color)}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">{stat.label}</p>
              <p className={cn("text-2xl font-black", stat.color)}>{stat.value}</p>
            </div>
          </div>
        ))}
        <div className="bg-surface-container-lowest p-4 rounded-xl flex flex-col justify-center shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Processing</span>
            <span className="text-xs font-mono font-bold text-primary">82%</span>
          </div>
          <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '82%' }}
              className="bg-primary h-full" 
            />
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={18} />
          <input 
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/40 shadow-sm"
            placeholder="Search by ID, Title or Keyword..."
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-surface-container-lowest text-sm font-semibold text-on-surface-variant rounded-xl border border-outline-variant/10 hover:bg-surface-bright transition-all shadow-sm">
            <Filter size={16} />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 primary-gradient text-sm font-bold text-white rounded-xl shadow-lg hover:opacity-90 transition-all">
            <Zap size={16} />
            AI Rescore
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-surface-container-low text-left">
              <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Tender Title</th>
              <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Source Portal</th>
              <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Type</th>
              <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Sector</th>
              <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Value (₹)</th>
              <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container">
            {tenders.map((tender, i) => (
              <motion.tr 
                key={tender.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-surface-bright group transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary-container font-headline leading-tight group-hover:text-primary">
                      {tender.title}
                    </span>
                    <span className="text-[10px] font-mono text-on-surface-variant uppercase mt-1">
                      ID: {tender.id}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-on-surface-variant">{tender.source}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 bg-primary/5 text-primary text-[10px] font-bold rounded-sm uppercase tracking-tighter">
                    {tender.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface-variant">{tender.sector}</td>
                <td className="px-6 py-4 text-sm font-bold text-on-surface">{tender.value}</td>
                <td className="px-6 py-4">
                  <div className={cn("inline-flex items-center px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-widest", tender.statusColor)}>
                    {tender.status}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-green-600 hover:bg-green-50 transition-colors border border-green-100 shadow-xs" title="Approve">
                      <Check size={18} />
                    </button>
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-error hover:bg-error-container/20 transition-colors border border-error-container/20 shadow-xs" title="Reject">
                      <XCircle size={18} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        <div className="px-6 py-4 flex items-center justify-between bg-surface-container-low/30 border-t border-surface-container text-xs font-medium text-on-surface-variant">
          <span>Showing 1-4 of 24 results</span>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded bg-white flex items-center justify-center hover:bg-surface-container transition-colors shadow-xs">
              <MoreVertical size={14} className="rotate-90" />
            </button>
            <button className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center shadow-md font-bold">1</button>
            <button className="w-8 h-8 rounded bg-white flex items-center justify-center hover:bg-surface-container transition-colors shadow-xs">2</button>
            <button className="w-8 h-8 rounded bg-white flex items-center justify-center hover:bg-surface-container transition-colors shadow-xs">3</button>
          </div>
        </div>
      </div>
    </div>
  );
}
