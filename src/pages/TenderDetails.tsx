import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  Download, 
  ExternalLink, 
  Save, 
  Clock, 
  CheckCircle, 
  Edit3, 
  Bell,
  FileText,
  Table as TableIcon
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

export default function TenderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="flex flex-col min-h-full">
      <div className="p-8 max-w-7xl mx-auto grid grid-cols-12 gap-8 w-full">
        {/* Center Column: Tender Information */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Header Section Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant/10 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="bg-green-100 text-green-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Relevant</span>
                  <span className="text-[10px] font-mono text-on-surface-variant bg-surface-container p-1 rounded">ID: {id || 'TW-2023-X982'}</span>
                </div>
                <h2 className="text-3xl font-black font-headline leading-tight text-primary-container">
                  Supply & Installation of Enterprise AI Infrastructure for Federal Logistics
                </h2>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-outline-variant/15">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Estimated Value</p>
                <p className="text-lg font-bold text-primary">$4.2M — $5.5M</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Submission Deadline</p>
                <p className="text-lg font-bold text-error">Oct 24, 2023</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-1">Domain</p>
                <p className="text-lg font-bold">Tech Infrastructure</p>
              </div>
            </div>
          </motion.div>

          {/* Structured Data Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:bg-surface-bright transition-all">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3 flex items-center gap-2">
                <CheckCircle size={14} /> Procuring Entity
              </h3>
              <p className="text-on-surface font-semibold">Department of Federal Logistics and Strategic Procurement</p>
            </div>
            
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 hover:bg-surface-bright transition-all">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3 flex items-center gap-2">
                <CheckCircle size={14} /> Opportunity Type
              </h3>
              <p className="text-on-surface font-semibold">Open Competitive Bidding (International)</p>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 md:col-span-2">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3 flex items-center gap-2">
                <CheckCircle size={14} /> Expected Scope
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                End-to-end deployment of scalable GPU clusters, high-speed interconnect fabric, and localized liquid cooling systems. 
                Includes 5-year maintenance and operational support for on-premise AI workloads across three strategic nodes.
              </p>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 border-l-4 border-amber-400">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-amber-700 mb-2 flex items-center gap-2">
                <Bell size={14} /> Pre-bid Meeting
              </h3>
              <p className="text-on-surface text-sm font-bold">Oct 12, 2023 at 14:00 EST</p>
              <p className="text-[10px] text-on-surface-variant">Virtual (MS Teams link provided to registered users)</p>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 border-l-4 border-error">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-error mb-2 flex items-center gap-2">
                <Bell size={14} /> Corrigendum Alert
              </h3>
              <p className="text-on-surface text-sm font-bold">Amendment 02: Hardware Specs Update</p>
              <p className="text-[10px] text-on-surface-variant">Revised technical requirement document attached below.</p>
            </div>

            {/* Attachments */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 md:col-span-2">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Official Attachments</h3>
              <div className="space-y-3">
                {[
                  { name: 'Tender_Notice_X982.pdf', size: '2.4 MB', date: 'Oct 10', icon: FileText },
                  { name: 'Technical_Requirements_V2.xlsx', size: '1.1 MB', date: 'Oct 15', icon: TableIcon },
                ].map((file) => (
                  <div key={file.name} className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <file.icon size={18} className="text-primary" />
                      <div>
                        <p className="text-sm font-bold">{file.name}</p>
                        <p className="text-[10px] text-on-surface-variant">{file.size} • Updated {file.date}</p>
                      </div>
                    </div>
                    <Download size={18} className="text-on-surface-variant group-hover:text-primary transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Interaction & Timeline */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container-high p-6 rounded-2xl space-y-6 shadow-sm border border-outline-variant/10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Management</h4>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Assign To</label>
                <select className="w-full bg-surface-container-lowest border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20 font-medium shadow-sm">
                  <option>Alex Sterling (Infrastructure Lead)</option>
                  <option>Sarah Chen (Senior Analyst)</option>
                  <option>Marcus Wright (Procurement VP)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Internal Notes</label>
                <textarea 
                  className="w-full bg-surface-container-lowest border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20 font-sans shadow-sm"
                  placeholder="Add internal notes for the team..."
                  rows={5}
                />
              </div>
              <button className="w-full py-4 primary-gradient text-white font-bold rounded-xl shadow-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                <Save size={18} />
                Update Tender
              </button>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10">
            <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6">Activity Timeline</h4>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-surface-container">
              {[
                { date: 'Oct 16, 2023 • 09:42 AM', content: 'Alex Sterling updated technical requirements note.', icon: Edit3, color: 'bg-primary-container' },
                { date: 'Oct 15, 2023 • 14:15 PM', content: 'System detected new Corrigendum alert from source portal.', icon: Bell, color: 'bg-amber-500' },
                { date: 'Oct 14, 2023 • 11:20 AM', content: 'AI Agent classified tender as "High Relevance".', icon: CheckCircle, color: 'bg-green-500' },
              ].map((item, i) => (
                <div key={i} className="relative pl-8">
                  <div className={cn("absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center z-10 border-4 border-white shadow-sm", item.color)}>
                    <item.icon size={10} className="text-white" />
                  </div>
                  <p className="text-[10px] font-mono text-on-surface-variant uppercase mb-1">{item.date}</p>
                  <p className="text-sm font-medium">{item.content}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-[10px] font-bold text-primary hover:bg-primary/5 rounded-lg transition-colors uppercase tracking-widest">
              View All History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
