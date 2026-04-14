import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Filter, 
  Newspaper, 
  Calendar, 
  MapPin, 
  User, 
  FileText, 
  Upload, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  MoreVertical,
  ChevronRight,
  Building2,
  Mail,
  Phone,
  Info
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

type TenderStatus = 'Discovered' | 'Documents Collected' | 'Under Review' | 'Applied' | 'Rejected' | 'Won' | 'Dropped';

interface OfflineTender {
  id: string;
  title: string;
  authority: string;
  source: string;
  sourceDetail: string;
  category: string;
  value: string;
  status: TenderStatus;
  discoveryDate: string;
  submissionDeadline: string;
  assignedStaff: string;
}

const statusConfig: Record<TenderStatus, { color: string; bg: string; icon: any }> = {
  'Discovered': { color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertCircle },
  'Documents Collected': { color: 'text-blue-600', bg: 'bg-blue-50', icon: FileText },
  'Under Review': { color: 'text-orange-600', bg: 'bg-orange-50', icon: Clock },
  'Applied': { color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle2 },
  'Rejected': { color: 'text-error', bg: 'bg-error-container/10', icon: XCircle },
  'Won': { color: 'text-green-800', bg: 'bg-green-100', icon: AwardIcon },
  'Dropped': { color: 'text-on-surface-variant', bg: 'bg-surface-container', icon: XCircle },
};

function AwardIcon({ size, className }: { size: number; className?: string }) {
  return <CheckCircle2 size={size} className={className} />;
}

const initialTenders: OfflineTender[] = [
  {
    id: 'OFF-2024-001',
    title: 'Rural Electrification Project - Block 7',
    authority: 'State Electricity Board',
    source: 'Newspaper',
    sourceDetail: 'The Daily Times, Oct 10, Page 14',
    category: 'Works',
    value: '₹ 4.2 Cr',
    status: 'Documents Collected',
    discoveryDate: 'Oct 11, 2024',
    submissionDeadline: 'Nov 05, 2024',
    assignedStaff: 'Rahul Sharma'
  },
  {
    id: 'OFF-2024-002',
    title: 'Supply of Medical Kits for Primary Health Centers',
    authority: 'District Health Society',
    source: 'Notice Board',
    sourceDetail: 'Collectorate Office, Main Wing',
    category: 'Goods',
    value: '₹ 85.0 L',
    status: 'Discovered',
    discoveryDate: 'Oct 12, 2024',
    submissionDeadline: 'Oct 28, 2024',
    assignedStaff: 'Priya Verma'
  }
];

export default function OfflineTenders() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tenders] = useState<OfflineTender[]>(initialTenders);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black font-headline text-on-surface">Offline Tender Management</h1>
          <p className="text-sm text-on-surface-variant">Manual entry and tracking system for non-digital procurement discovery.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="primary-gradient text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:opacity-90 transition-all active:scale-95"
        >
          <Plus size={20} />
          Add Offline Tender
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Discovered', value: '14', color: 'text-amber-600' },
          { label: 'Docs Collected', value: '08', color: 'text-blue-600' },
          { label: 'Applied', value: '05', color: 'text-green-600' },
          { label: 'Won', value: '02', color: 'text-primary' },
        ].map((stat) => (
          <div key={stat.label} className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
            <p className={cn("text-2xl font-black", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={18} />
          <input 
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 shadow-sm"
            placeholder="Search by ID, Title or Authority..."
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-surface-container-lowest text-sm font-semibold text-on-surface-variant rounded-xl border border-outline-variant/10 hover:bg-surface-bright transition-all shadow-sm">
          <Filter size={16} />
          Filters
        </button>
      </div>

      {/* Tender List */}
      <div className="space-y-4">
        {tenders.map((tender, i) => (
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
                  <div className={cn("flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", statusConfig[tender.status].bg, statusConfig[tender.status].color)}>
                    {(() => {
                      const Icon = statusConfig[tender.status].icon;
                      return <Icon size={12} />;
                    })()}
                    {tender.status}
                  </div>
                  <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container p-1 rounded">ID: {tender.id}</span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant uppercase">
                    <Newspaper size={12} />
                    {tender.source}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-headline text-primary-container group-hover:text-primary transition-colors">{tender.title}</h3>
                  <p className="text-sm text-on-surface-variant font-medium flex items-center gap-2">
                    <Building2 size={14} /> {tender.authority}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t border-outline-variant/5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Source Detail</p>
                    <p className="text-xs font-medium line-clamp-1">{tender.sourceDetail}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Est. Value</p>
                    <p className="text-xs font-bold text-primary">{tender.value}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Submission Deadline</p>
                    <p className="text-xs font-bold text-error flex items-center gap-1">
                      <Clock size={12} /> {tender.submissionDeadline}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Assigned To</p>
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                        {tender.assignedStaff.charAt(0)}
                      </div>
                      <span className="text-xs font-bold">{tender.assignedStaff}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-row lg:flex-col justify-end gap-2 shrink-0">
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary/5 text-primary text-xs font-bold rounded-xl hover:bg-primary/10 transition-all">
                  Update Status
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-surface-container text-on-surface-variant text-xs font-bold rounded-xl hover:bg-surface-container-high transition-all">
                  View Details
                </button>
                <button className="flex items-center justify-center w-10 h-10 bg-surface-container-low text-on-surface-variant rounded-xl hover:bg-white transition-all self-end lg:self-auto">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Entry Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-surface rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-low">
                <div>
                  <h2 className="text-xl font-black font-headline text-on-surface">New Offline Tender Entry</h2>
                  <p className="text-xs text-on-surface-variant">Capture manual discovery data for offline procurement tracking.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors"
                >
                  <XCircle size={24} className="text-on-surface-variant" />
                </button>
              </div>

              {/* Modal Body - Scrollable Form */}
              <div className="flex-1 overflow-y-auto p-8 space-y-10 no-scrollbar">
                {/* Section 1: Basic Information */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <Info size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Basic Information</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Tender Title</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Enter full tender title..." />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Description</label>
                      <textarea className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" rows={3} placeholder="Briefly describe the scope of work..." />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Issuing Authority</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="e.g., Municipal Corporation" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Authority Type</label>
                      <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20">
                        <option>Government Department</option>
                        <option>Private Company</option>
                        <option>NGO / Non-Profit</option>
                        <option>Public Sector Undertaking</option>
                      </select>
                    </div>
                  </div>
                </section>

                {/* Section 2: Discovery Source */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <Newspaper size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Source of Information</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Discovery Method</label>
                      <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20">
                        <option>Newspaper Advertisement</option>
                        <option>Physical Notice Board</option>
                        <option>Word of Mouth / Contact</option>
                        <option>Physical Letter / Courier</option>
                        <option>Site Visit / Field Discovery</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Source Details</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Paper name, Date, Page or Location..." />
                    </div>
                  </div>
                </section>

                {/* Section 3: Tender Details */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <FileText size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Tender Specifications</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Reference Number</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Ref # if available" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Category</label>
                      <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20">
                        <option>Works</option>
                        <option>Goods</option>
                        <option>Services</option>
                        <option>Consultancy</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Estimated Value</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="e.g., 50 Lakhs" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Document Availability</label>
                      <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20">
                        <option>Available (Yes)</option>
                        <option>Not Available (No)</option>
                        <option>Partial / Incomplete</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Collection Method</label>
                      <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20">
                        <option>Collect in Person</option>
                        <option>Request by Post</option>
                        <option>Pay & Collect</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Office Hours</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="e.g., 10 AM - 5 PM" />
                    </div>
                    <div className="space-y-2 md:col-span-3">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Collection Address</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Full physical address for document collection..." />
                    </div>
                  </div>
                </section>

                {/* Section 4: Important Dates */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <Calendar size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Important Dates</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Discovery Date</label>
                      <input type="date" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Last Date to Collect Docs</label>
                      <input type="date" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Pre-Bid Meeting</label>
                      <input type="date" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Submission Deadline</label>
                      <input type="date" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Opening Date</label>
                      <input type="date" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Expected Award Date</label>
                      <input type="date" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" />
                    </div>
                  </div>
                </section>

                {/* Section 5: Document Uploads */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <Upload size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Document Upload Section (Scanned Copies)</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Newspaper Clipping / Notice Photo',
                      'Tender Notice Copy',
                      'Full Tender Document (Scanned PDF)',
                      'Corrigendum / Amendment Notices',
                      'Submission Acknowledgement'
                    ].map((label) => (
                      <div key={label} className="p-4 border-2 border-dashed border-outline-variant/20 rounded-xl flex items-center justify-between hover:border-primary/40 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            <Upload size={20} />
                          </div>
                          <span className="text-xs font-bold text-on-surface-variant">{label}</span>
                        </div>
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Upload</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section 6: Assignments */}
                <section className="space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <User size={18} />
                    <h3 className="font-bold uppercase tracking-widest text-xs">Personnel Assignment</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Assigned Staff (Tracking)</label>
                      <select className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20">
                        <option>Rahul Sharma</option>
                        <option>Priya Verma</option>
                        <option>Amit Patel</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Field Agent (Discovery)</label>
                      <input className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20" placeholder="Name of person who discovered it..." />
                    </div>
                  </div>
                </section>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-outline-variant/10 bg-surface-container-low flex justify-end gap-3">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 text-sm font-bold text-on-surface-variant hover:bg-surface-container rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  className="px-8 py-3 primary-gradient text-white font-bold rounded-xl shadow-lg hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  Save Tender Entry
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
