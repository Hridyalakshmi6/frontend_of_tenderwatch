import * as React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, 
  Newspaper, 
  AlertCircle, 
  Calendar, 
  RefreshCw, 
  BarChart3, 
  Trophy,
  Settings,
  Archive,
  Search,
  Send,
  Clock,
  Mail,
  MessageSquare,
  Bell,
  ChevronRight,
  ExternalLink,
  ArrowUpRight,
  Filter,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

type Tab = 'today' | 'archive' | 'settings';

export default function MorningDigest() {
  const [activeTab, setActiveTab] = useState<Tab>('today');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black font-headline text-on-surface flex items-center gap-3">
            <Sun className="text-amber-500" size={32} />
            Morning Digest
          </h1>
          <p className="text-on-surface-variant mt-1">Your daily automated procurement intelligence summary</p>
        </div>
        
        <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant/10">
          <button 
            onClick={() => setActiveTab('today')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
              activeTab === 'today' ? "bg-white shadow-sm text-primary" : "text-on-surface-variant hover:text-primary"
            )}
          >
            <Sun size={16} /> Today
          </button>
          <button 
            onClick={() => setActiveTab('archive')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
              activeTab === 'archive' ? "bg-white shadow-sm text-primary" : "text-on-surface-variant hover:text-primary"
            )}
          >
            <Archive size={16} /> Archive
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
              activeTab === 'settings' ? "bg-white shadow-sm text-primary" : "text-on-surface-variant hover:text-primary"
            )}
          >
            <Settings size={16} /> Settings
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'today' && (
          <div key="today">
            <TodayDigest />
          </div>
        )}
        {activeTab === 'archive' && (
          <div key="archive">
            <DigestArchive searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          </div>
        )}
        {activeTab === 'settings' && (
          <div key="settings">
            <DigestSettings />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TodayDigest() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 pb-12"
    >
      <div className="bg-primary/5 border border-primary/10 p-6 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Sun size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold font-headline text-on-surface">Monday, April 13, 2026</h2>
            <p className="text-sm text-on-surface-variant">Generated at 07:00 AM • 12 critical updates identified</p>
          </div>
        </div>
        <button className="flex items-center gap-2 text-primary font-bold text-sm hover:underline">
          <Send size={16} /> Share with Team
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: New & Deadlines */}
        <div className="lg:col-span-2 space-y-8">
          {/* New Tenders */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Newspaper size={18} />
              <h3 className="text-xs font-bold uppercase tracking-widest">New Tenders Discovered (4)</h3>
            </div>
            <div className="space-y-3">
              {[
                { title: "Smart City Infrastructure Phase II", authority: "Municipal Corp", value: "₹45.2 Cr", source: "Online Portal", type: "Digital" },
                { title: "Highway Lighting Maintenance", authority: "PWD State", value: "₹2.8 Cr", source: "Times of India", type: "Offline" },
                { title: "IT Hardware Procurement", authority: "Education Dept", value: "₹1.5 Cr", source: "GeM Portal", type: "Digital" },
                { title: "Bridge Construction - Sector 4", authority: "NHAI", value: "₹120 Cr", source: "Notice Board", type: "Offline" },
              ].map((tender, i) => (
                <div key={i} className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all group cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">{tender.title}</h4>
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider",
                      tender.type === 'Digital' ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {tender.type}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-on-surface-variant">
                    <span className="flex items-center gap-1"><RefreshCw size={12} /> {tender.authority}</span>
                    <span className="flex items-center gap-1 font-bold text-on-surface">{tender.value}</span>
                    <span className="flex items-center gap-1 opacity-70">Source: {tender.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Deadlines & Alerts */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-error">
              <AlertCircle size={18} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Today's Deadlines & Urgent Alerts</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-error/5 border border-error/20 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-error mb-2">
                  <Clock size={16} />
                  <span className="text-xs font-bold uppercase">Submission Closes Today</span>
                </div>
                <p className="text-sm font-bold text-on-surface">Water Treatment Plant Upgrade</p>
                <p className="text-xs text-on-surface-variant mt-1">Deadline: 03:00 PM (4 hours left)</p>
              </div>
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-amber-700 mb-2">
                  <Calendar size={16} />
                  <span className="text-xs font-bold uppercase">Pre-bid Meeting Today</span>
                </div>
                <p className="text-sm font-bold text-on-surface">Solar Grid Installation</p>
                <p className="text-xs text-on-surface-variant mt-1">Location: Conference Hall, HQ (11:00 AM)</p>
              </div>
            </div>
          </section>

          {/* Upcoming This Week */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Calendar size={18} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Upcoming This Week</h3>
            </div>
            <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 overflow-hidden">
              {[
                { date: "Apr 15", event: "Tender Closing: Metro Rail Signalling", type: "Deadline" },
                { date: "Apr 16", event: "Milestone: Foundation Completion (Project X)", type: "Project" },
                { date: "Apr 18", event: "Site Visit: Coastal Road Project", type: "Inspection" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-b border-outline-variant/5 last:border-0 hover:bg-white transition-colors">
                  <div className="w-12 text-center">
                    <p className="text-xs font-bold text-primary uppercase">{item.date.split(' ')[0]}</p>
                    <p className="text-lg font-black text-on-surface leading-none">{item.date.split(' ')[1]}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-on-surface">{item.event}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5">{item.type}</p>
                  </div>
                  <ChevronRight size={16} className="text-on-surface-variant/30" />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Stats, Updates, Recommendations */}
        <div className="space-y-8">
          {/* Quick Stats */}
          <section className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
            <div className="flex items-center gap-2 text-on-surface-variant mb-4">
              <BarChart3 size={18} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Quick Stats Snapshot</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-2xl font-black text-primary">24</p>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold">Active Tenders</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-black text-agent-green">08</p>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold">Applied (Week)</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-black text-blue-600">12</p>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold">Live Projects</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-black text-amber-600">68%</p>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold">Win Rate</p>
              </div>
            </div>
          </section>

          {/* Status Updates */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <RefreshCw size={18} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Yesterday's Updates</h3>
            </div>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-1 h-10 bg-agent-green rounded-full shrink-0" />
                <div>
                  <p className="text-xs font-bold text-on-surface">WON: Office Renovation Project</p>
                  <p className="text-[10px] text-on-surface-variant">Status updated from Applied to Won</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1 h-10 bg-blue-500 rounded-full shrink-0" />
                <div>
                  <p className="text-xs font-bold text-on-surface">DOCS COLLECTED: Bridge Repair</p>
                  <p className="text-[10px] text-on-surface-variant">Field agent updated offline entry</p>
                </div>
              </div>
            </div>
          </section>

          {/* Recommendations */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <Trophy size={18} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Opportunities Recommended</h3>
            </div>
            <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <ArrowUpRight size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">High Value: Airport Expansion</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">Matches your sector & value range (₹500 Cr+)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Repeat Client: State Health Dept</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">New tender from a client you've worked with</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

function DigestArchive({ searchQuery, setSearchQuery }: { searchQuery: string, setSearchQuery: (s: string) => void }) {
  const archives = [
    { date: "Apr 12, 2026", updates: 15, status: "Delivered" },
    { date: "Apr 11, 2026", updates: 8, status: "Delivered" },
    { date: "Apr 10, 2026", updates: 22, status: "Delivered" },
    { date: "Apr 09, 2026", updates: 11, status: "Delivered" },
    { date: "Apr 08, 2026", updates: 19, status: "Delivered" },
    { date: "Apr 07, 2026", updates: 14, status: "Delivered" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={20} />
        <input 
          type="text" 
          placeholder="Search past digests by date or content..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-surface-container-low border border-outline-variant/10 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/10 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-outline-variant/10">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Date</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Updates</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant">Status</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-on-surface-variant text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {archives.map((digest, i) => (
              <tr key={i} className="border-b border-outline-variant/5 last:border-0 hover:bg-white transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                      <Calendar size={18} />
                    </div>
                    <span className="font-bold text-on-surface">{digest.date}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-on-surface-variant">{digest.updates} Critical Updates</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-agent-green">
                    <CheckCircle2 size={14} /> {digest.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors" title="View Digest">
                      <ExternalLink size={18} />
                    </button>
                    <button className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors" title="Resend to Team">
                      <Send size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function DigestSettings() {
  const [deliveryTime, setDeliveryTime] = useState('07:00');
  const [channels, setChannels] = useState(['email', 'in-app']);
  const [frequency, setFrequency] = useState('daily');

  const toggleChannel = (channel: string) => {
    setChannels(prev => 
      prev.includes(channel) ? prev.filter(c => c !== channel) : [...prev, channel]
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8"
    >
      <div className="space-y-8">
        <section className="space-y-4">
          <h3 className="text-lg font-bold font-headline text-on-surface">Delivery Preferences</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Delivery Time</label>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50" size={18} />
                  <input 
                    type="time" 
                    value={deliveryTime}
                    onChange={(e) => setDeliveryTime(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-outline-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <span className="text-sm text-on-surface-variant">Local Time</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Delivery Channels</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'email', label: 'Email', icon: Mail },
                  { id: 'sms', label: 'SMS', icon: MessageSquare },
                  { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
                  { id: 'in-app', label: 'In-App', icon: Bell },
                ].map((channel) => (
                  <button
                    key={channel.id}
                    onClick={() => toggleChannel(channel.id)}
                    className={cn(
                      "flex items-center gap-3 p-4 rounded-xl border transition-all text-left",
                      channels.includes(channel.id) 
                        ? "bg-primary text-white border-primary shadow-md" 
                        : "bg-surface-container-low border-outline-variant/10 text-on-surface-variant hover:border-primary/30"
                    )}
                  >
                    <channel.icon size={18} />
                    <span className="text-sm font-bold">{channel.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Frequency</label>
              <select 
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20"
              >
                <option value="daily">Every Day</option>
                <option value="weekdays">Weekdays Only</option>
                <option value="custom">Custom Schedule</option>
              </select>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-lg font-bold font-headline text-on-surface">Content Filters</h3>
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 space-y-4">
            {[
              "New Tenders Discovered",
              "Today's Deadlines & Alerts",
              "Upcoming This Week",
              "Status Updates from Yesterday",
              "Quick Stats Snapshot",
              "Opportunities Recommended"
            ].map((section, i) => (
              <label key={i} className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors">{section}</span>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20" />
              </label>
            ))}
          </div>
        </section>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h3 className="text-lg font-bold font-headline text-on-surface">Advanced Filtering</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Category Filter</label>
              <div className="flex flex-wrap gap-2">
                {['Infrastructure', 'IT Services', 'Healthcare', 'Education', 'Maintenance'].map((cat, i) => (
                  <span key={i} className="px-3 py-1.5 bg-primary/5 text-primary text-xs font-bold rounded-full border border-primary/10 flex items-center gap-2">
                    {cat} <XCircle size={14} className="cursor-pointer opacity-50 hover:opacity-100" />
                  </span>
                ))}
                <button className="px-3 py-1.5 bg-surface-container-low text-on-surface-variant text-xs font-bold rounded-full border border-outline-variant/10 hover:border-primary/30 transition-all">
                  + Add Category
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Minimum Tender Value (₹)</label>
              <input 
                type="range" 
                min="0" 
                max="100000000" 
                step="1000000"
                className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                <span>Any Value</span>
                <span>₹10 Cr+</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Additional Recipients</label>
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="team-member@company.com"
                    className="flex-1 px-4 py-2 bg-surface-container-low border border-outline-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20"
                  />
                  <button className="px-4 py-2 bg-primary text-white font-bold rounded-xl shadow-md hover:opacity-90 transition-all">
                    Add
                  </button>
                </div>
                <div className="space-y-2">
                  {['ceo@company.com', 'bidding-team@company.com'].map((email, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-surface-container-low rounded-xl border border-outline-variant/5">
                      <span className="text-xs text-on-surface">{email}</span>
                      <button className="text-error hover:underline text-[10px] font-bold uppercase">Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="pt-8 border-t border-outline-variant/10">
          <button className="w-full py-4 primary-gradient text-white font-bold rounded-2xl shadow-xl hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <CheckCircle2 size={20} />
            Save Digest Preferences
          </button>
          <p className="text-center text-[10px] text-on-surface-variant uppercase tracking-widest mt-4 font-bold">
            Next digest scheduled for tomorrow at {deliveryTime} AM
          </p>
        </div>
      </div>
    </motion.div>
  );
}
