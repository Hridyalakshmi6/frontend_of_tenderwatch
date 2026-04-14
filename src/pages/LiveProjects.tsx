import { motion } from 'motion/react';
import { 
  Building2, 
  Calendar, 
  User, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  FileText, 
  CreditCard,
  Plus,
  ArrowUpRight,
  Camera
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const liveProjects = [
  {
    id: 'PRJ-2024-001',
    name: 'Smart Grid Implementation - Zone A',
    client: 'State Power Authority',
    value: '$2.4M',
    startDate: 'Jan 15, 2024',
    endDate: 'Dec 20, 2024',
    progress: 65,
    manager: 'Sarah Chen',
    location: 'Metropolis North',
    phase: 'Execution',
    phaseColor: 'bg-blue-100 text-blue-700',
    alerts: 2,
    paymentStatus: { billed: '$1.5M', received: '$1.2M', pending: '$300k' }
  },
  {
    id: 'PRJ-2024-012',
    name: 'Gov-Cloud Data Center Migration',
    client: 'Ministry of IT',
    value: '$850k',
    startDate: 'Mar 01, 2024',
    endDate: 'Aug 15, 2024',
    progress: 30,
    manager: 'Alex Sterling',
    location: 'Central Data Hub',
    phase: 'Planning',
    phaseColor: 'bg-purple-100 text-purple-700',
    alerts: 0,
    paymentStatus: { billed: '$250k', received: '$250k', pending: '$0' }
  }
];

export default function LiveProjects() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Dashboard Summary Stats */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Projects', value: '12', icon: Building2, color: 'text-primary', bg: 'bg-primary/5' },
          { label: 'Nearing Deadline', value: '3', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Pipeline Value', value: '$14.2M', icon: ArrowUpRight, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Payment Dues', value: '$1.8M', icon: CreditCard, color: 'text-error', bg: 'bg-error-container/10' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col space-y-2 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{stat.label}</span>
              <stat.icon size={18} className={stat.color} />
            </div>
            <p className={cn("text-2xl font-black font-headline", stat.color)}>{stat.value}</p>
          </motion.div>
        ))}
      </section>

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black font-headline text-on-surface">Ongoing Project Portfolio</h2>
        <button className="primary-gradient text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg hover:opacity-90 transition-all">
          <Plus size={18} /> New Project Entry
        </button>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {liveProjects.map((project, i) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden flex flex-col"
          >
            {/* Card Header */}
            <div className="p-6 border-b border-outline-variant/5">
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={cn("px-2 py-0.5 text-[10px] font-bold uppercase rounded-sm", project.phaseColor)}>
                      {project.phase}
                    </span>
                    <span className="text-[10px] font-mono text-on-surface-variant">ID: {project.id}</span>
                  </div>
                  <h3 className="text-xl font-bold font-headline text-primary-container">{project.name}</h3>
                  <p className="text-sm text-on-surface-variant font-medium">{project.client}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Contract Value</p>
                  <p className="text-lg font-black text-primary">{project.value}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Completion Progress</span>
                  <span className="text-xs font-black text-primary">{project.progress}%</span>
                </div>
                <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                    className="h-full primary-gradient"
                  />
                </div>
              </div>
            </div>

            {/* Card Body: Details Grid */}
            <div className="p-6 grid grid-cols-2 gap-6 bg-surface-container-low/30">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-xs text-on-surface-variant">
                    <User size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Project Manager</p>
                    <p className="text-sm font-bold">{project.manager}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-xs text-on-surface-variant">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Work Location</p>
                    <p className="text-sm font-bold">{project.location}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-xs text-on-surface-variant">
                    <Calendar size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Timeline</p>
                    <p className="text-sm font-bold">{project.startDate} — {project.endDate}</p>
                  </div>
                </div>
                {project.alerts > 0 && (
                  <div className="flex items-center gap-3 text-error">
                    <div className="w-8 h-8 rounded-lg bg-error-container/20 flex items-center justify-center shadow-xs">
                      <AlertTriangle size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest">Active Alerts</p>
                      <p className="text-sm font-bold">{project.alerts} Issues Flagged</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Card Footer: Financials & Actions */}
            <div className="p-6 border-t border-outline-variant/5 flex justify-between items-center">
              <div className="flex gap-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Billed</p>
                  <p className="text-xs font-bold">{project.paymentStatus.billed}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Received</p>
                  <p className="text-xs font-bold text-green-600">{project.paymentStatus.received}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Pending</p>
                  <p className="text-xs font-bold text-error">{project.paymentStatus.pending}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-surface-container-low rounded-lg hover:bg-white transition-all shadow-xs text-on-surface-variant" title="Documents">
                  <FileText size={18} />
                </button>
                <button className="p-2 bg-surface-container-low rounded-lg hover:bg-white transition-all shadow-xs text-on-surface-variant" title="Gallery">
                  <Camera size={18} />
                </button>
                <button className="px-4 py-2 bg-primary/5 text-primary text-xs font-bold rounded-lg hover:bg-primary/10 transition-all">
                  Project Hub
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
