import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Eye, 
  UserCheck, 
  AlertCircle, 
  ArrowRight,
  Timer,
  ExternalLink,
  Zap,
  Building2,
  CreditCard,
  Clock,
  Newspaper
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const stats = [
  { label: 'Portals Monitored', value: '7+', trend: '+2 active', icon: Zap, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Pending Reviews', value: '24', trend: 'Action Required', icon: Eye, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Assigned Tenders', value: '12', trend: 'In Progress', icon: UserCheck, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Upcoming Deadlines', value: '3', trend: 'Next 48h', icon: AlertCircle, color: 'text-error', bg: 'bg-error-container/10' },
];

const projectStats = [
  { label: 'Active Projects', value: '12', icon: Building2, color: 'text-primary' },
  { label: 'Nearing Deadline', value: '3', icon: Clock, color: 'text-amber-600' },
  { label: 'Pipeline Value', value: '$14.2M', icon: TrendingUp, color: 'text-green-600' },
  { label: 'Payment Dues', value: '$1.8M', icon: CreditCard, color: 'text-error' },
];

const digestItems = [
  {
    id: 'TW-9023',
    title: 'Enterprise Security Infrastructure Modernization — Phase II',
    relevance: 'High Relevance',
    domain: 'Cybersecurity',
    deadline: '4d 12h',
    value: '$1.2M - $1.8M',
    issuer: 'Gov. Digital Service',
    description: 'Provision of comprehensive firewall upgrades, endpoint protection, and 24/7 SOC services for the regional transport authority...'
  },
  {
    id: 'TW-1104',
    title: 'Multi-Cloud Strategy and Implementation Support',
    relevance: 'Medium Match',
    domain: 'Cloud Services',
    deadline: '12d 06h',
    value: '$450k',
    issuer: 'Urban Planning Auth.',
    description: 'Strategic advisory and technical support for transitioning legacy workloads to a hybrid cloud environment across three major regions...'
  }
];

const activity = [
  { time: '14:20 PM', content: 'Agent detected a new match on E-Procure Portal for "Data Analytics".', type: 'info' },
  { time: '11:05 AM', content: 'Sarah assigned Tender #8821 to legal review team.', type: 'success' },
  { time: '09:12 AM', content: 'Daily Digest generated. 24 new items require your attention.', type: 'warning' },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Stats Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col space-y-2 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{stat.label}</span>
              <stat.icon size={18} className="text-primary-container" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-black font-headline text-on-surface">{stat.value}</span>
              <span className={`text-[10px] font-bold ${stat.color} ${stat.bg} px-2 py-0.5 rounded-full`}>
                {stat.trend}
              </span>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Live Projects Summary - NEW */}
      <section className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold font-headline text-on-surface flex items-center gap-2">
            <Building2 size={20} className="text-primary" /> Live Projects Overview
          </h2>
          <Link to="/live-projects" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
            Manage Projects <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {projectStats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="flex items-center gap-2 text-on-surface-variant">
                <stat.icon size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{stat.label}</span>
              </div>
              <p className={cn("text-xl font-black font-headline", stat.color)}>{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column: Digest Preview */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold font-headline text-on-surface">Today's Digest Preview</h2>
              <Link to="/inbox" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                View All Matches <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-4">
              {digestItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 group hover:border-primary/30 transition-all shadow-sm"
                >
                  <div className="flex justify-between mb-4">
                    <div className="flex flex-wrap gap-2">
                      <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded-sm tracking-tighter ${
                        item.relevance.includes('High') ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {item.relevance}
                      </span>
                      <span className="px-2 py-1 bg-surface-container text-on-surface-variant text-[10px] font-bold uppercase rounded-sm tracking-tighter">
                        {item.domain}
                      </span>
                    </div>
                    <div className="flex items-center text-error space-x-1">
                      <Timer size={14} />
                      <span className="text-xs font-bold font-mono">{item.deadline}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold font-headline text-primary-container mb-2 leading-snug group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant line-clamp-2 mb-4">
                    {item.description}
                  </p>

                  <div className="flex justify-between items-center pt-4 border-t border-outline-variant/10">
                    <div className="flex items-center space-x-6">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold">Estimated Value</span>
                        <span className="text-sm font-bold font-mono">{item.value}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-on-surface-variant uppercase font-bold">Issuer</span>
                        <span className="text-sm font-medium">{item.issuer}</span>
                      </div>
                    </div>
                    <Link 
                      to={`/tender/${item.id}`}
                      className="primary-gradient text-white px-4 py-2 rounded-lg text-xs font-bold shadow-md hover:opacity-90 transition-all"
                    >
                      Review Tender
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Trend Graph Placeholder - MOVED FROM RIGHT TO LEFT */}
          <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/15 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-lg font-bold font-headline text-on-surface">Opportunity Volume</h3>
                <p className="text-xs text-on-surface-variant mt-1">Market trends across monitored portals</p>
              </div>
              <div className="text-right">
                <span className="text-sm text-blue-600 font-bold flex items-center justify-end gap-1">
                  <TrendingUp size={14} /> +12.4%
                </span>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold mt-1">vs Last Week</p>
              </div>
            </div>
            <div className="flex items-end space-x-3 h-48">
              {[40, 60, 75, 100, 80, 60, 45, 90, 70, 55, 85, 95].map((h, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex-1 rounded-t-lg transition-all duration-500 hover:opacity-80 cursor-pointer group relative",
                    i === 7 ? "bg-primary" : "bg-surface-container-high"
                  )}
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {h} Tenders
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 font-mono text-[10px] text-on-surface-variant uppercase tracking-widest border-t border-outline-variant/10 pt-4">
              <span>Oct 01</span>
              <span>Oct 04</span>
              <span>Oct 07</span>
              <span>Oct 10</span>
              <span>Oct 13</span>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Intelligence & Trends */}
        <div className="space-y-8">
          {/* Quick Access Section - NEW */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Quick Access</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link to="/inbox" className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 hover:bg-surface-bright transition-all group">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Zap size={16} />
                </div>
                <span className="text-xs font-bold text-on-surface">Inbox</span>
              </Link>
              <Link to="/offline-tenders" className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 hover:bg-surface-bright transition-all group">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Newspaper size={16} />
                </div>
                <span className="text-xs font-bold text-on-surface">Offline</span>
              </Link>
              <Link to="/master-list" className="col-span-2 bg-surface-container-low p-4 rounded-xl border border-outline-variant/15 hover:bg-surface-bright transition-all group flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <UserCheck size={16} />
                </div>
                <span className="text-xs font-bold text-on-surface">Master List</span>
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold font-headline text-on-surface">Live Intelligence</h2>
            <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15 shadow-sm">
              <div className="space-y-6">
                {activity.map((item, i) => (
                  <div key={i} className="flex gap-4 relative">
                    {i !== activity.length - 1 && (
                      <div className="absolute top-4 left-1 w-[1px] h-10 bg-outline-variant/30" />
                    )}
                    <div className="relative">
                      <div className={`h-2 w-2 rounded-full mt-1.5 ring-4 ${
                        item.type === 'info' ? 'bg-blue-500 ring-blue-50' : 
                        item.type === 'success' ? 'bg-green-500 ring-green-50' : 
                        'bg-amber-500 ring-amber-50'
                      }`} />
                    </div>
                    <div>
                      <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tight mb-1">{item.time}</p>
                      <p className="text-sm font-medium leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Status Card */}
          <div className="bg-agent-bg rounded-xl p-6 text-white overflow-hidden relative group shadow-xl">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary-container opacity-20 rounded-full blur-3xl group-hover:opacity-40 transition-opacity" />
            <div className="relative z-10 flex flex-col space-y-4">
              <div className="flex items-center space-x-2">
                <Zap size={16} className="text-agent-green" />
                <h3 className="font-mono text-[10px] font-bold uppercase tracking-widest text-agent-green">Agent Status: Active</h3>
              </div>
              <p className="font-mono text-xs leading-relaxed opacity-80">
                "Scanning 42 global procurement databases. Sentiment analysis complete for 12 current bids. High-relevance alert active for 'infrastructure'."
              </p>
              <button className="w-full py-2 border border-agent-green/30 rounded font-mono text-[10px] text-agent-green hover:bg-agent-green/10 transition-colors uppercase tracking-widest">
                Enter Agent Console
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
