import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  Download, 
  FileText, 
  AlertCircle, 
  RotateCcw, 
  Archive,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const rejectedTenders = [
  {
    id: 'TEND-2023-RJ-001',
    title: 'Smart City Surveillance Network - Phase 1',
    authority: 'Municipal Corp. of Delhi',
    category: 'Works',
    submissionDate: 'Aug 12, 2023',
    rejectionPhase: 'Phase 1 – Technical',
    reason: 'Missing ISO 27001 certification in technical bid envelope.',
    rejectionDate: 'Sep 05, 2023',
    status: 'Rejected - P1',
    statusColor: 'bg-error-container/20 text-error'
  },
  {
    id: 'TEND-2023-RJ-042',
    title: 'High-Speed Rail Signaling System',
    authority: 'National Rail Authority',
    category: 'Goods',
    submissionDate: 'Jul 20, 2023',
    rejectionPhase: 'Phase 2 – Financial',
    reason: 'Bid value exceeded allocated budget by 12.5%.',
    rejectionDate: 'Aug 28, 2023',
    status: 'Rejected - P2',
    statusColor: 'bg-amber-100 text-amber-800'
  },
  {
    id: 'TEND-2023-RJ-105',
    title: 'Digital Literacy Program for Schools',
    authority: 'Ministry of Education',
    category: 'Services',
    submissionDate: 'Jun 15, 2023',
    rejectionPhase: 'Phase 1 – Technical',
    reason: 'Inadequate experience in similar projects (Required: 5 years).',
    rejectionDate: 'Jul 10, 2023',
    status: 'Rejected - P1',
    statusColor: 'bg-error-container/20 text-error'
  }
];

export default function RejectedTenders() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black font-headline text-on-surface">Rejected Tenders Log</h1>
          <p className="text-sm text-on-surface-variant">Audit and tracking for bids that did not clear early phases.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low text-sm font-bold rounded-xl border border-outline-variant/10 hover:bg-white transition-all">
            <Download size={16} /> Export PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low text-sm font-bold rounded-xl border border-outline-variant/10 hover:bg-white transition-all">
            <FileText size={16} /> Export Excel
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-4 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10 shadow-sm">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={18} />
          <input 
            className="w-full pl-10 pr-4 py-2 bg-white border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
            placeholder="Search by ID or Title..."
          />
        </div>
        <select className="bg-white border-none rounded-xl py-2 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20">
          <option>All Rejection Phases</option>
          <option>Phase 1 – Technical</option>
          <option>Phase 2 – Financial</option>
        </select>
        <select className="bg-white border-none rounded-xl py-2 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20">
          <option>All Categories</option>
          <option>Works</option>
          <option>Goods</option>
          <option>Services</option>
        </select>
        <button className="flex items-center gap-2 px-4 py-2 text-primary font-bold text-sm hover:bg-primary/5 rounded-xl transition-all">
          <Filter size={16} /> More Filters
        </button>
      </div>

      {/* List View */}
      <div className="space-y-4">
        {rejectedTenders.map((tender, i) => (
          <motion.div 
            key={tender.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:border-primary/20 transition-all group"
          >
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={cn("px-3 py-1 text-[10px] font-bold uppercase rounded-full tracking-widest", tender.statusColor)}>
                    {tender.status}
                  </span>
                  <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container p-1 rounded">ID: {tender.id}</span>
                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">{tender.category}</span>
                </div>
                
                <div>
                  <h3 className="text-lg font-bold font-headline text-primary-container group-hover:text-primary transition-colors">{tender.title}</h3>
                  <p className="text-sm text-on-surface-variant font-medium">{tender.authority}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-outline-variant/5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Submission Date</p>
                    <p className="text-xs font-bold">{tender.submissionDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Rejection Date</p>
                    <p className="text-xs font-bold">{tender.rejectionDate}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-error mb-1 flex items-center gap-1">
                      <AlertCircle size={12} /> Reason for Rejection
                    </p>
                    <p className="text-xs font-medium text-on-surface-variant">{tender.reason}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-row lg:flex-col justify-end gap-2 shrink-0">
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary/5 text-primary text-xs font-bold rounded-xl hover:bg-primary/10 transition-all">
                  <RotateCcw size={14} /> Re-apply
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-surface-container text-on-surface-variant text-xs font-bold rounded-xl hover:bg-surface-container-high transition-all">
                  <Archive size={14} /> Archive
                </button>
                <button className="flex items-center justify-center w-10 h-10 bg-surface-container-low text-on-surface-variant rounded-xl hover:bg-white transition-all self-end lg:self-auto">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination Placeholder */}
      <div className="flex justify-center pt-4">
        <button className="text-xs font-bold text-on-surface-variant hover:text-primary flex items-center gap-1 uppercase tracking-widest">
          Load More History <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
